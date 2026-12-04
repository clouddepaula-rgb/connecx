'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Film, Play, X } from 'lucide-react'
import { getVideoSource, parseHttpsUrl, type PortfolioVideo } from '@/lib/video-portfolio'

export default function VideoGallery({ videos }: { videos: PortfolioVideo[] | null }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<{
    video: PortfolioVideo
    source: NonNullable<ReturnType<typeof getVideoSource>>
  } | null>(null)
  const [playbackError, setPlaybackError] = useState(false)

  const entries = (videos ?? []).flatMap(video => {
    const source = getVideoSource(video.video_url)
    return source ? [{ video, source }] : []
  })

  if (!entries.length) {
    return (
      <div className="rounded-radius border border-white/[0.08] bg-white/3 px-6 py-14 text-center">
        <Film aria-hidden="true" className="mx-auto mb-4 size-8 text-accent" strokeWidth={1.5} />
        <p className="font-syne text-lg font-bold">
          {videos === null ? 'Portfólio temporariamente indisponível' : 'Em breve, novos trabalhos por aqui'}
        </p>
        <p className="mt-1 text-sm text-text-muted">
          {videos === null ? 'Volte mais tarde para ver os vídeos.' : 'Os vídeos publicados aparecerão nesta galeria.'}
        </p>
      </div>
    )
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {entries.map(({ video, source }) => {
          const cover = (video.cover_url && parseHttpsUrl(video.cover_url)?.href) || source.coverUrl

          return (
            <li key={video.id} className="min-w-0">
              <article className="group relative h-full overflow-hidden rounded-radius border border-white/[0.08] bg-white/3 transition-all duration-300 hover:border-white/15 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] motion-safe:hover:-translate-y-1">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`Assistir a ${video.title}`}
                  onClick={() => {
                    setSelected({ video, source })
                    setPlaybackError(false)
                    dialog.current?.showModal()
                  }}
                  className="relative grid aspect-video w-full cursor-pointer place-items-center overflow-hidden border-b border-white/5 bg-linear-to-br from-bg-card via-bg-primary to-accent-3/15 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent"
                >
                  <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-linear-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  {cover && (
                    <Image
                      src={cover}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover opacity-75 transition-opacity group-hover:opacity-100"
                      onError={event => { event.currentTarget.style.visibility = 'hidden' }}
                    />
                  )}
                  <span className="relative grid size-14 place-items-center rounded-full border border-white/15 bg-bg-deep/80 text-white transition-colors group-hover:border-accent group-hover:bg-accent">
                    <Play aria-hidden="true" className="ml-0.5 size-5 fill-current" />
                  </span>
                  {video.orientation === 'vertical' && (
                    <span className="absolute bottom-3 right-3 rounded-md bg-bg-deep/90 px-2 py-1 text-xs text-white">Vertical</span>
                  )}
                </button>
                <div className="p-5 sm:p-7">
                  {video.category && <p className="mb-2 text-[0.8rem] font-medium tracking-[0.1em] text-accent uppercase wrap-break-word">{video.category}</p>}
                  <h3 className="font-syne text-[1.25rem] font-bold leading-tight tracking-tight wrap-break-word">{video.title}</h3>
                  {video.description && <p className="mt-2 text-[0.95rem] leading-[1.65] text-text-muted whitespace-pre-line wrap-break-word">{video.description}</p>}
                </div>
              </article>
            </li>
          )
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="video-player-title"
        onClose={() => setSelected(null)}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%_-_24px)] max-w-[930px] overflow-y-auto rounded-radius border border-white/15 bg-bg-primary text-white backdrop:bg-black/85"
      >
        <div className="flex items-start justify-between gap-4 px-4 py-3">
          <h2 id="video-player-title" className="self-center font-syne text-base font-bold wrap-anywhere">{selected?.video.title}</h2>
          <button
            type="button"
            aria-label="Fechar vídeo"
            onClick={() => dialog.current?.close()}
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 hover:bg-white/10 focus-visible:outline-accent"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        {selected && (
          <>
            <div className={selected.video.orientation === 'vertical'
              ? 'relative mx-auto aspect-9/16 w-full max-w-[min(100%,36dvh)] overflow-hidden bg-black'
              : 'relative mx-auto aspect-video w-full max-w-[min(100%,125dvh)] overflow-hidden bg-black'}>
              {selected.source.kind === 'embed' ? (
                <iframe
                  src={selected.source.playerUrl}
                  title={selected.video.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 size-full border-0"
                />
              ) : (
                <video
                  aria-label={selected.video.title}
                  src={selected.source.playerUrl}
                  controls
                  autoPlay
                  playsInline
                  onError={() => setPlaybackError(true)}
                  className="absolute inset-0 size-full"
                />
              )}
            </div>
            <div className="px-4 py-3 text-sm">
              {playbackError && <p role="status" className="mb-2 text-text-muted">Não foi possível reproduzir o arquivo aqui.</p>}
              <a
                href={selected.video.video_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-accent-hover hover:underline"
              >
                Abrir vídeo na origem <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
