'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { VIDEO_PORTFOLIO_PATH } from '@/lib/video-portfolio'

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const links = [
  { href: '/#para-quem', label: 'Para Quem' },
  { href: '/#portfolio', label: 'Projetos' },
  { href: VIDEO_PORTFOLIO_PATH, label: 'Edição de Vídeos' },
  { href: '/#processo', label: 'Processo' },
  { href: '/#diferencial', label: 'Diferencial' },
]

export default function Navbar({ config, videoPage = false, contactHref = '/#contato' }: {
  config: { logo_text?: string; logo_span?: string; nav_cta_text?: string }
  videoPage?: boolean
  contactHref?: string
}) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const ctaText = videoPage ? 'Pedir orçamento' : config.nav_cta_text || 'Quero meu site'

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-1000 transition-all duration-300 py-4",
      isScrolled ? "bg-bg-deep/85 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent"
    )}>
      <div className="max-w-1140 mx-auto px-6 flex items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <Image 
            src="/logo.png" 
            alt="Logo" 
            width={28} 
            height={28} 
            className="filter invert brightness-100"
            priority
          />
          <div className="font-syne font-bold text-[1.2rem] text-white tracking-tight">
            {config.logo_text || 'Connecx'}
            <span className="text-accent">{config.logo_span || 'x'}</span>
          </div>
        </Link>

        <div className="hidden items-center gap-4 lg:flex xl:gap-8">
          {links.map(({ href, label }) => {
            const current = videoPage && href === VIDEO_PORTFOLIO_PATH
            return (
              <Link key={href} href={href} aria-current={current ? 'page' : undefined}
                className={cn('whitespace-nowrap text-[0.9rem] no-underline transition-colors hover:text-white', current ? 'text-accent' : 'text-text-muted')}>
                {label}
              </Link>
            )
          })}
        </div>

        <a href={contactHref} className="hidden shrink-0 items-center rounded-full bg-accent px-[22px] py-[10px] text-[0.85rem] font-medium text-white no-underline transition-all hover:-translate-y-px hover:bg-accent-hover lg:inline-flex">
          {ctaText}
        </a>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden flex flex-col gap-[5px] bg-none border-none cursor-pointer p-1"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMobileMenuOpen ? <X className="text-white w-6 h-6" /> : <Menu className="text-white w-6 h-6" />}
        </button>
      </div>

      <div id="mobile-navigation" inert={!isMobileMenuOpen} className={cn(
        "lg:hidden absolute top-full left-0 right-0 bg-bg-surface border-b border-white/5 overflow-hidden transition-all duration-300",
        isMobileMenuOpen ? "max-h-[min(440px,calc(100dvh-60px))] overflow-y-auto py-6" : "max-h-0 py-0"
      )}>
        <div className="flex flex-col items-center gap-6">
          {links.map(({ href, label }) => {
            const current = videoPage && href === VIDEO_PORTFOLIO_PATH
            return (
              <Link key={href} href={href} aria-current={current ? 'page' : undefined}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn('no-underline hover:text-white', current ? 'text-accent' : 'text-text-muted')}>
                {label}
              </Link>
            )
          })}
          <a href={contactHref} onClick={() => setIsMobileMenuOpen(false)} className="rounded-full bg-accent px-6 py-3 text-white no-underline">
            {videoPage ? ctaText : 'Quero meu site'}
          </a>
        </div>
      </div>
    </nav>
  )
}
