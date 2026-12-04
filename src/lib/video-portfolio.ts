export const VIDEO_PORTFOLIO_PATH = '/edicao-de-videos'

export type PortfolioVideo = {
  id: number
  title: string
  description: string
  category: string
  video_url: string
  cover_url: string | null
  orientation: 'horizontal' | 'vertical'
}

export type AdminPortfolioVideo = PortfolioVideo & {
  position: number
  active: boolean
}

export type VideoAdminData =
  | { status: 'ready'; videos: AdminPortfolioVideo[] }
  | { status: 'forbidden' | 'migration-required' | 'unavailable' }

type VideoSource = {
  kind: 'embed' | 'file'
  playerUrl: string
  coverUrl?: string
}

export function parseHttpsUrl(value: string): URL | null {
  if (value.length > 2048) return null
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url : null
  } catch {
    return null
  }
}

export function getVideoSource(value: string): VideoSource | null {
  const url = parseHttpsUrl(value)
  if (!url) return null

  const host = url.hostname
  const path = url.pathname.split('/').filter(Boolean)

  if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtube-nocookie.com'].includes(host)) {
    let id: string | null | undefined
    if (host === 'youtu.be') {
      id = path[0]
    } else if (path[0] === 'watch') {
      id = url.searchParams.get('v')
    } else if (['shorts', 'embed', 'live'].includes(path[0])) {
      id = path[1]
    }

    if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return null
    return {
      kind: 'embed',
      playerUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`,
      coverUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    }
  }

  if (['vimeo.com', 'www.vimeo.com', 'player.vimeo.com'].includes(host)) {
    const [id, pathHash] = path[0] === 'video' ? path.slice(1) : path
    const hash = url.searchParams.get('h') || pathHash
    if (!id || !/^\d+$/.test(id) || (hash && !/^[a-zA-Z0-9]+$/.test(hash))) return null

    const player = new URL(`https://player.vimeo.com/video/${id}`)
    if (hash) player.searchParams.set('h', hash)
    player.searchParams.set('autoplay', '1')
    return { kind: 'embed', playerUrl: player.href }
  }

  if (/\.(mp4|webm)$/i.test(url.pathname)) {
    return { kind: 'file', playerUrl: url.href }
  }

  return null
}
