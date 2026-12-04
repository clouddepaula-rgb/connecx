'use client'

import Link from 'next/link'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { clsx } from 'clsx'
import HeroBackdrop from './HeroBackdrop'
import { heroPrimaryActionClass, heroSecondaryActionClass, heroSubtitleClass, heroTitleClass } from './heroStyles'

export default function Hero({ config }: { config: any }) {
  const { ref, isRevealed } = useScrollReveal()

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center text-center pt-[120px] pb-20 overflow-hidden"
    >
      <HeroBackdrop />

      <div className="max-w-1140 mx-auto px-6 relative z-2">
        <span 
          className={clsx(
            "reveal inline-block px-5 py-2 rounded-full text-[0.8rem] font-medium tracking-[0.08em] uppercase text-accent border border-accent/20 bg-accent/5 mb-7",
            isRevealed && "revealed"
          )}
        >
          {config.hero_badge || 'Tecnologia de Alto Nível · Entrega Real'}
        </span>

        <h1 
          className={clsx(
            "reveal delay-100",
            heroTitleClass,
            isRevealed && "revealed"
          )}
        >
          {config.hero_title || 'Seu negócio merece um site'}<br />
          <span className="text-gradient">{config.hero_title_span || 'que trabalha por você.'}</span>
        </h1>

        <p 
          className={clsx(
            "reveal delay-200",
            heroSubtitleClass,
            isRevealed && "revealed"
          )}
        >
          {config.hero_sub || 'Sites desenvolvidos sob medida para restaurantes, micro e grandes empresas. Design que converte. Entrega em dias, não meses.'}
        </p>

        <div 
          className={clsx(
            "reveal delay-300 flex flex-wrap gap-4 justify-center mb-[60px]",
            isRevealed && "revealed"
          )}
        >
          <Link href="#contato" className={heroPrimaryActionClass}>
            {config.hero_cta_primary || 'Quero meu site →'}
          </Link>
          <Link href="#portfolio" className={heroSecondaryActionClass}>
            {config.hero_cta_ghost || 'Ver projetos ↓'}
          </Link>
        </div>

        <div 
          className={clsx(
            "reveal delay-400 flex flex-wrap items-center justify-center gap-8",
            isRevealed && "revealed"
          )}
        >
          <div className="flex flex-col items-center gap-1">
            <strong className="font-syne text-2xl font-bold">{config.proof_1_num || '15+'}</strong>
            <span className="text-[0.8rem] text-text-muted uppercase tracking-wider">{config.proof_1_label || 'projetos entregues'}</span>
          </div>
          <div className="w-px h-10 bg-white/5 hidden sm:block" />
          <div className="flex flex-col items-center gap-1">
            <strong className="font-syne text-2xl font-bold">{config.proof_2_num || '7 dias'}</strong>
            <span className="text-[0.8rem] text-text-muted uppercase tracking-wider">{config.proof_2_label || 'prazo médio'}</span>
          </div>
          <div className="w-px h-10 bg-white/5 hidden sm:block" />
          <div className="flex flex-col items-center gap-1">
            <strong className="font-syne text-2xl font-bold">{config.proof_3_num || '100%'}</strong>
            <span className="text-[0.8rem] text-text-muted uppercase tracking-wider">{config.proof_3_label || 'satisfação'}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
