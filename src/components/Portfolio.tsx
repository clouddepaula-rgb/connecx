'use client'

import { useState, useRef, useEffect } from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { useScrollReveal } from '@/hooks/useScrollReveal'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export default function Portfolio({ projects, config }: { projects: any[], config: any }) {
  const [activeProject, setActiveProject] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const { ref, isRevealed } = useScrollReveal()

  const currentProject = projects[activeProject] || { title: 'Carregando...', url_display: '' }

  useEffect(() => {
    setIsLoading(true)
  }, [activeProject])

  useEffect(() => {
    let timeoutId: NodeJS.Timeout
    
    const handleResize = () => {
      clearTimeout(timeoutId)
      // Debounce to prevent layout thrashing
      timeoutId = setTimeout(() => {
        if (!wrapperRef.current || !iframeRef.current) return
        const wrapperWidth = wrapperRef.current.clientWidth
        const wrapperHeight = wrapperRef.current.clientHeight

        if (wrapperWidth < 600) {
          // Mobile view: Render a 375px mobile viewport and scale it to fit
          const baseMobileWidth = 375
          const scale = wrapperWidth / baseMobileWidth
          iframeRef.current.style.width = `${baseMobileWidth}px`
          iframeRef.current.style.transform = `scale(${scale})`
          if (scale > 0) {
            iframeRef.current.style.height = `${wrapperHeight / scale}px`
          }
        } else {
          // Desktop view: Render a 1280px desktop viewport and scale it to fit
          const baseWidth = 1280
          const scale = wrapperWidth / baseWidth
          iframeRef.current.style.width = `${baseWidth}px`
          iframeRef.current.style.transform = `scale(${scale})`
          if (scale > 0) {
            iframeRef.current.style.height = `${wrapperHeight / scale}px`
          }
        }
      }, 100)
    }

    window.addEventListener('resize', handleResize)
    handleResize()
    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(timeoutId)
    }
  }, [activeProject])

  return (
    <section className="py-30 bg-bg-primary relative" id="portfolio" ref={ref}>
      <div className="max-w-1140 mx-auto px-6">
        <span 
          className={clsx(
            "reveal inline-block text-[0.8rem] font-medium uppercase tracking-[0.1em] text-accent mb-4",
            isRevealed && "revealed"
          )}
        >
          {config.section_portfolio_tag || 'Projetos reais'}
        </span>
        <h2 
          className={clsx(
            "reveal delay-100 font-syne text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold mb-4",
            isRevealed && "revealed"
          )}
        >
          {config.section_portfolio_title || 'Veja o que já foi construído'}
        </h2>
        <p className="text-text-muted text-[1.05rem] mb-12">Clique em um projeto para ver ao vivo dentro desta página.</p>

        <div className="flex flex-col w-full">
          {/* Projects Selectors Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 w-full">
            {projects.map((proj, i) => (
              <button
                key={proj.id || i}
                onClick={() => setActiveProject(i)}
                className={cn(
                  "flex items-center gap-3.5 p-4.5 bg-[#0e0e16]/80 border rounded-lg cursor-pointer transition-all duration-300 text-left backdrop-blur-sm",
                  activeProject === i 
                    ? "border-accent bg-accent/5 text-white shadow-[0_0_20px_rgba(255,107,53,0.15)]" 
                    : "border-white/5 text-text-muted hover:border-white/10 hover:bg-white/[0.02] hover:text-white"
                )}
              >
                <span className={cn(
                  "font-syne font-bold text-[1.4rem] tracking-tight leading-none select-none",
                  activeProject === i ? "text-accent" : "text-white/15"
                )}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <strong className="text-[0.85rem] md:text-[0.9rem] font-bold tracking-tight text-white/90 line-clamp-1">
                    {proj.title}
                  </strong>
                  <span className="text-[0.65rem] md:text-[0.7rem] font-medium tracking-wider text-text-muted uppercase line-clamp-1">
                    {proj.category}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Browser Mockup */}
          <div 
            className={clsx(
              "reveal delay-200 rounded-2xl overflow-hidden border border-white/5 bg-[#0d0d12] shadow-[0_30px_100px_rgba(0,0,0,0.6)] w-full mt-8",
              isRevealed && "revealed"
            )}
          >
            {/* Browser Header */}
            <div className="flex items-center justify-between gap-4 p-3.5 bg-[#08080c] border-b border-white/5">
              {/* Left spacer for desktop alignment */}
              <div className="w-[150px] hidden md:block" />
              
              {/* Centered URL Bar */}
              <div className="flex-1 max-w-[600px] bg-black/40 px-4 py-1.5 rounded-lg text-[0.75rem] text-text-muted truncate text-center font-mono border border-white/5">
                {currentProject.url_display || '...'}
              </div>
              
              {/* Right Button */}
              <div className="flex justify-end min-w-[150px]">
                <a
                  href={currentProject.url_display ? (currentProject.url_display.startsWith('http') ? currentProject.url_display : `https://${currentProject.url_display}`) : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 text-[0.75rem] font-bold text-accent border border-accent/30 hover:border-accent hover:bg-accent/5 rounded-lg transition-all duration-300 whitespace-nowrap"
                >
                  Visitar ao vivo 
                  <span className="text-[0.8rem]">↗</span>
                </a>
              </div>
            </div>
            
            {/* Iframe Wrapper */}
            <div className="relative w-full aspect-[4/5] md:aspect-video bg-[#0f0f13] overflow-hidden" ref={wrapperRef}>
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#0f0f13]/90 z-10 transition-opacity duration-300">
                  <div className="w-8 h-8 border-3 border-accent/20 border-t-accent rounded-full animate-spin-slow" />
                </div>
              )}
              
              <iframe 
                ref={iframeRef}
                title={`Preview do projeto ${currentProject.title}`}
                src={isRevealed && currentProject.url_display ? (currentProject.url_display.startsWith('http') ? currentProject.url_display : `https://${currentProject.url_display}`) : 'about:blank'}
                onLoad={() => setIsLoading(false)}
                className="origin-top-left transition-opacity duration-400 border-none bg-white"
                style={{ opacity: isLoading ? 0 : 1 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

