'use server'

import { revalidatePath } from 'next/cache'
import { getVideoSource, parseHttpsUrl, VIDEO_PORTFOLIO_PATH } from '@/lib/video-portfolio'
import { getVideoAdminClient } from '@/lib/video-portfolio.server'

type Result = { success: true } | { error: string }
const accessError = 'Esta conta não tem permissão para gerenciar os vídeos.'

function field(form: FormData, name: string) {
  const value = form.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

function validId(id: number) {
  return Number.isInteger(id) && id > 0 && id <= 2147483647
}

function refreshVideos(): Result {
  revalidatePath('/admin')
  revalidatePath(VIDEO_PORTFOLIO_PATH)
  return { success: true }
}

export async function savePortfolioVideo(id: number | null, form: FormData): Promise<Result> {
  const supabase = await getVideoAdminClient()
  if (!supabase) return { error: accessError }
  if (id !== null && !validId(id)) return { error: 'Vídeo inválido.' }

  const title = field(form, 'title')
  const description = field(form, 'description')
  const category = field(form, 'category')
  const videoUrl = field(form, 'video_url')
  const coverUrl = field(form, 'cover_url')
  const orientation = field(form, 'orientation')
  const rawPosition = field(form, 'position')
  const position = Number(rawPosition)

  if (!title || title.length > 120) return { error: 'Informe um título de até 120 caracteres.' }
  if (description.length > 1500 || category.length > 60) return { error: 'Revise o tamanho da descrição e da categoria.' }
  if (!getVideoSource(videoUrl)) return { error: 'Use um link HTTPS do YouTube, Vimeo ou um endereço direto para MP4 ou WebM.' }
  const cover = coverUrl ? parseHttpsUrl(coverUrl) : null
  if (coverUrl && !cover) return { error: 'Informe um endereço HTTPS válido para a capa.' }
  if (orientation !== 'horizontal' && orientation !== 'vertical') return { error: 'Escolha um formato válido.' }
  if (!/^\d+$/.test(rawPosition) || position > 2147483647) return { error: 'Informe uma posição inteira a partir de 0.' }

  const video = {
    title,
    description,
    category,
    video_url: new URL(videoUrl).href,
    cover_url: cover?.href ?? null,
    orientation,
    position,
    active: form.get('active') === 'on',
  }
  const query = supabase.from('video_portfolio')
  const mutation = id === null ? query.insert(video) : query.update(video).eq('id', id)
  const { data, error } = await mutation.select('id').maybeSingle()

  if (error || !data) return { error: 'Não foi possível salvar o vídeo. Atualize o painel e tente novamente.' }
  return refreshVideos()
}

export async function deletePortfolioVideo(id: number): Promise<Result> {
  const supabase = await getVideoAdminClient()
  if (!supabase) return { error: accessError }
  if (!validId(id)) return { error: 'Vídeo inválido.' }

  const { data, error } = await supabase
    .from('video_portfolio')
    .delete()
    .eq('id', id)
    .select('id')
    .maybeSingle()

  if (error || !data) return { error: 'Não foi possível excluir o vídeo. Atualize o painel e tente novamente.' }
  return refreshVideos()
}
