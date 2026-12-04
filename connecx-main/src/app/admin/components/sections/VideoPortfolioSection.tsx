'use client'

import { useState, useTransition, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowUpRight, Pencil, Plus, Trash2 } from 'lucide-react'
import { deletePortfolioVideo, savePortfolioVideo } from '../../video-actions'
import { VIDEO_PORTFOLIO_PATH, type AdminPortfolioVideo, type VideoAdminData } from '@/lib/video-portfolio'

const inputClass = 'w-full rounded-md border border-white/10 bg-[#1a1a1a] px-3 py-2.5 text-white focus-visible:outline-2 focus-visible:outline-accent'
const panelClass = 'rounded-radius-sm border border-white/10 bg-[#141414] p-5'
const secondaryButton = 'inline-flex cursor-pointer items-center gap-2 rounded-md border border-white/15 px-3 py-2 text-sm font-semibold text-white transition-colors hover:border-accent disabled:opacity-50'

const setupMessages = {
  forbidden: 'Esta conta precisa de permissão para gerenciar o portfólio de vídeos.',
  'migration-required': 'Aplique a migração do portfólio de vídeos no Supabase para ativar esta seção.',
  unavailable: 'Não foi possível carregar os vídeos. Atualize a página para tentar novamente.',
}

export default function VideoPortfolioSection({ data }: { data: VideoAdminData }) {
  const router = useRouter()
  const [editor, setEditor] = useState<AdminPortfolioVideo | 'new' | null>(null)
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null)
  const [pending, startTransition] = useTransition()

  const editingVideo = editor && editor !== 'new' ? editor : null

  function openEditor(video: AdminPortfolioVideo | 'new') {
    setFeedback(null)
    setEditor(video)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setFeedback(null)

    startTransition(async () => {
      const result = await savePortfolioVideo(editingVideo?.id ?? null, form)
      if ('error' in result) {
        setFeedback({ type: 'error', text: result.error })
        return
      }
      setEditor(null)
      setFeedback({ type: 'success', text: 'Vídeo salvo.' })
      router.refresh()
    })
  }

  function remove(video: AdminPortfolioVideo) {
    if (!window.confirm(`Excluir “${video.title}” do portfólio?`)) return
    setFeedback(null)

    startTransition(async () => {
      const result = await deletePortfolioVideo(video.id)
      if ('error' in result) {
        setFeedback({ type: 'error', text: result.error })
        return
      }
      if (editingVideo?.id === video.id) setEditor(null)
      setFeedback({ type: 'success', text: 'Vídeo excluído.' })
      router.refresh()
    })
  }

  return (
    <section className="max-w-5xl space-y-5" aria-labelledby="video-section-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 id="video-section-heading" className="font-syne text-2xl font-extrabold">Portfólio de vídeos</h1>
        <div className="flex flex-wrap gap-2">
          <Link href={VIDEO_PORTFOLIO_PATH} target="_blank" className={secondaryButton}>
            Ver página pública <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          {data.status === 'ready' && (
            <button type="button" onClick={() => openEditor('new')} disabled={pending}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-accent px-3 py-2 text-sm font-bold text-bg-deep hover:bg-accent-hover disabled:opacity-50">
              <Plus aria-hidden="true" className="size-4" /> Novo vídeo
            </button>
          )}
        </div>
      </div>

      {feedback && (
        <p role={feedback.type === 'error' ? 'alert' : 'status'}
          className={feedback.type === 'error' ? 'text-sm text-red-300' : 'text-sm text-emerald-300'}>
          {feedback.text}
        </p>
      )}

      {data.status !== 'ready' ? (
        <p className={panelClass}>{setupMessages[data.status]}</p>
      ) : (
        <>
          {editor && (
            <form key={editor === 'new' ? 'new' : editor.id} onSubmit={submit} className={panelClass}>
              <h2 className="mb-4 font-syne text-lg font-bold">{editingVideo ? 'Editar vídeo' : 'Cadastrar vídeo'}</h2>
              <fieldset disabled={pending} className="grid min-w-0 gap-4 sm:grid-cols-2 disabled:opacity-60">
                <label className="grid gap-1.5 text-sm">
                  Título
                  <input name="title" autoFocus required maxLength={120} defaultValue={editingVideo?.title} className={inputClass} />
                </label>
                <label className="grid gap-1.5 text-sm">
                  Categoria (opcional)
                  <input name="category" maxLength={60} defaultValue={editingVideo?.category} placeholder="Ex.: Reels, publicidade" className={inputClass} />
                </label>
                <label className="grid gap-1.5 text-sm sm:col-span-2">
                  Link do vídeo
                  <input name="video_url" type="url" required maxLength={2048} defaultValue={editingVideo?.video_url}
                    placeholder="https://" aria-describedby="video-url-help" className={inputClass} />
                  <small id="video-url-help" className="text-text-muted">Cole a URL pública do Supabase Storage para arquivos MP4 ou WebM. O campo também aceita YouTube e Vimeo.</small>
                </label>
                <label className="grid gap-1.5 text-sm sm:col-span-2">
                  Link da capa (opcional)
                  <input name="cover_url" type="url" maxLength={2048} defaultValue={editingVideo?.cover_url ?? ''}
                    placeholder="https://" className={inputClass} />
                </label>
                <label className="grid gap-1.5 text-sm sm:col-span-2">
                  Descrição (opcional)
                  <textarea name="description" rows={3} maxLength={1500} defaultValue={editingVideo?.description} className={inputClass} />
                </label>
                <label className="grid gap-1.5 text-sm">
                  Formato
                  <select name="orientation" defaultValue={editingVideo?.orientation ?? 'horizontal'} className={inputClass}>
                    <option value="horizontal">Horizontal (16:9)</option>
                    <option value="vertical">Vertical (9:16)</option>
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm">
                  Ordem de exibição
                  <input name="position" type="number" min={0} max={2147483647} step={1} required defaultValue={editingVideo?.position ?? 0}
                    aria-describedby="video-order-help" className={inputClass} />
                  <small id="video-order-help" className="text-text-muted">Os menores números aparecem primeiro.</small>
                </label>
                <label className="flex items-center gap-2 text-sm sm:col-span-2">
                  <input name="active" type="checkbox" defaultChecked={editingVideo?.active ?? false} className="size-4 accent-accent" />
                  Publicar no site
                </label>
              </fieldset>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="submit" disabled={pending} className="cursor-pointer rounded-md bg-accent px-4 py-2 text-sm font-bold text-bg-deep hover:bg-accent-hover disabled:opacity-50">
                  {pending ? 'Aguarde…' : 'Salvar vídeo'}
                </button>
                <button type="button" disabled={pending} className={secondaryButton} onClick={() => { setEditor(null); setFeedback(null) }}>
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {data.videos.length === 0 ? (
            <p className={`${panelClass} text-text-muted`}>Nenhum vídeo cadastrado.</p>
          ) : (
            <ul aria-label="Vídeos cadastrados" className="space-y-2">
              {data.videos.map(video => (
                <li key={video.id} className={`${panelClass} flex flex-wrap items-center justify-between gap-3`}>
                  <div className="min-w-0">
                    <p className="font-semibold wrap-anywhere">{video.title}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-text-muted">
                      <span className={video.active ? 'text-emerald-300' : 'text-text-muted'}>{video.active ? 'Publicado' : 'Rascunho'}</span>
                      {video.category && <span>{video.category}</span>}
                      <span>Ordem {video.position}</span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" aria-label={`Editar ${video.title}`} onClick={() => openEditor(video)} disabled={pending} className={secondaryButton}>
                      <Pencil aria-hidden="true" className="size-4" /> Editar
                    </button>
                    <button type="button" aria-label={`Excluir ${video.title}`} onClick={() => remove(video)} disabled={pending} className={secondaryButton}>
                      <Trash2 aria-hidden="true" className="size-4" /> Excluir
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}
