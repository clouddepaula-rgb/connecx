import 'server-only'

import type { SupabaseClient } from '@supabase/supabase-js'

import { supabase } from '@/lib/supabase'
import { createClient } from '@/lib/supabase/server'
import type { AdminPortfolioVideo, PortfolioVideo, VideoAdminData } from '@/lib/video-portfolio'

const publicFields = 'id,title,description,category,video_url,cover_url,orientation'

export async function getPublishedVideos(): Promise<PortfolioVideo[] | null> {
  if (!supabase) return null

  const { data, error } = await supabase
    .from('video_portfolio')
    .select(publicFields)
    .eq('active', true)
    .order('position')
    .order('id')

  return error ? null : data
}

export async function getVideoAdminClient(client?: SupabaseClient) {
  const supabase = client ?? await createClient()
  if (!supabase) return null

  const { data: { user } } = await supabase.auth.getUser()
  return user?.app_metadata.connecx_video_admin === true ? supabase : null
}

export async function getAdminVideos(client: SupabaseClient): Promise<VideoAdminData> {
  const admin = await getVideoAdminClient(client)
  if (!admin) return { status: 'forbidden' }

  const { data, error } = await admin
    .from('video_portfolio')
    .select(`${publicFields},position,active`)
    .order('position')
    .order('id')

  if (error?.code === 'PGRST205' || error?.code === '42P01') return { status: 'migration-required' }
  if (error) return { status: 'unavailable' }
  return { status: 'ready', videos: data as AdminPortfolioVideo[] }
}
