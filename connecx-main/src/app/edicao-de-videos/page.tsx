import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroBackdrop from '@/components/HeroBackdrop'
import { heroPrimaryActionClass, heroSecondaryActionClass, heroSubtitleClass, heroTitleClass } from '@/components/heroStyles'
import { ConnecxDB, supabase } from '@/lib/supabase'
import { VIDEO_PORTFOLIO_PATH } from '@/lib/video-portfolio'
import { getPublishedVideos } from '@/lib/video-portfolio.server'
import VideoGallery from './VideoGallery'

export const metadata: Metadata = {
  title: 'Edição de Vídeos | Connecx',
  description: 'Conheça o portfólio de edição de vídeos da Connecx.',
  alternates: { canonical: `https://connecx.com.br${VIDEO_PORTFOLIO_PATH}` },
}

export const dynamic = 'force-dynamic'

export default async function VideoPortfolioPage() {
  const [videos, config] = await Promise.all([
    getPublishedVideos(),
    supabase ? ConnecxDB.getSiteConfig() : null,
  ])
  const siteConfig = config ?? {}
  const phone = String(siteConfig.whatsapp_number ?? '').replace(/\D/g, '')
  const contactHref = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent('Olá! Gostaria de um orçamento para edição de vídeo.')}`
    : '/#contato'

  return (
    <>
      <Navbar config={siteConfig} videoPage contactHref={contactHref} />
      <main className="min-h-screen">
        <header className="relative flex min-h-[min(560px,90svh)] items-center justify-center overflow-hidden pb-16 pt-[120px] text-center sm:pb-20">
          <HeroBackdrop />
          <div className="relative z-2 mx-auto max-w-1140 px-6">
            <h1 className={heroTitleClass}>
              Edição de <span className="text-gradient">Vídeos</span>
            </h1>
            <p className={heroSubtitleClass}>
              Confira os vídeos que editei para marcas, redes sociais e outros projetos.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href={contactHref} className={`inline-flex items-center gap-2 ${heroPrimaryActionClass}`}>
                Pedir orçamento <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <a href="#trabalhos" className={`inline-flex items-center gap-2 ${heroSecondaryActionClass}`}>
                Ver trabalhos <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </header>

        <section id="trabalhos" aria-labelledby="trabalhos-title" className="scroll-mt-16 bg-bg-primary py-20 sm:py-30">
          <div className="mx-auto max-w-1140 px-6">
            <h2 id="trabalhos-title" className="mb-8 font-syne text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold leading-[1.2] tracking-tight">
              Trabalhos publicados
            </h2>
            <VideoGallery videos={videos} />
          </div>
        </section>
      </main>
      <Footer config={siteConfig} />
    </>
  )
}
