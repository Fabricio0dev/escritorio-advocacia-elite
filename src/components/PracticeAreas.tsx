import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading.tsx'
import { CardPattern } from './ui/CardPattern.tsx'
import { areaIcons } from './ui/icons.ts'
import { cn } from '../lib/cn.ts'
import { EASE_LUXE, VIEWPORT_ONCE } from '../lib/motion.ts'
import { trackSpotlight } from '../lib/spotlight.ts'
import { useSiteActions } from '../context/SiteActions.ts'
import { firmData } from '../config/firmData.ts'
import type { PracticeArea } from '../config/types.ts'

/** Posição de cada card no Bento Grid (6 colunas no desktop). */
const LAYOUT = [
  'md:col-span-2 lg:col-span-4 lg:row-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'md:col-span-2 lg:col-span-2',
]

function AreaCard({ area, index, onOpen }: { area: PracticeArea; index: number; onOpen: () => void }) {
  const Icon = areaIcons[area.icon]
  const featured = index === 0

  return (
    <motion.article
      className={cn(
        'spotlight group relative flex min-h-[21rem] flex-col overflow-clip rounded-[26px] border border-line bg-surface p-7 transition-[border-color,box-shadow] duration-500 hover:border-line-strong hover:shadow-[0_30px_80px_-40px_rgb(198_168_124/0.35)] has-[:focus-visible]:border-gold sm:p-8 lg:p-9',
        featured && 'lg:min-h-[44rem]',
        LAYOUT[index],
      )}
      onPointerMove={trackSpotlight}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 1, delay: (index % 3) * 0.08, ease: EASE_LUXE }}
    >
      <CardPattern
        pattern={area.pattern}
        className={cn(
          'opacity-40 transition-[opacity,transform] duration-1000 ease-[var(--ease-luxe)] group-hover:scale-[1.04] group-hover:opacity-80',
          featured ? 'origin-bottom-right' : 'origin-bottom-right [mask-image:linear-gradient(to_top_left,#000_20%,transparent_70%)]',
        )}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-surface via-surface/80 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <motion.span
          layoutId={`area-icon-${area.id}`}
          className="flex size-14 items-center justify-center rounded-2xl border border-line-strong bg-obsidian/70 text-gold transition-colors duration-500 group-hover:border-gold/60"
        >
          <Icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
        </motion.span>
        <span className="font-mono text-[0.7rem] tracking-[0.12em] text-mist">
          {area.index} <span className="text-gold/50">/</span> {String(firmData.practiceAreas.length).padStart(2, '0')}
        </span>
      </div>

      <div className={cn('relative z-10 mt-auto', featured ? 'pt-24 lg:pt-32' : 'pt-14')}>
        <h3
          className={cn(
            'font-display font-medium leading-[1.02] tracking-[-0.01em] text-ivory',
            featured ? 'max-w-xl text-[2.3rem] sm:text-[2.8rem] lg:text-[3.6rem]' : 'text-[1.85rem] sm:text-[2rem]',
          )}
        >
          {area.title}
        </h3>
        <p className={cn('mt-4 leading-relaxed text-mist', featured ? 'max-w-lg text-[1.02rem]' : 'text-[0.94rem]')}>
          {area.summary}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Destaques">
          {area.highlights.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-mist transition-colors duration-500 group-hover:border-line-strong group-hover:text-ivory/85"
            >
              {item}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          className="mt-8 inline-flex items-center gap-2.5 text-[0.9rem] font-medium text-gold outline-none transition-colors duration-300 after:absolute after:inset-0 after:z-0 after:rounded-[26px] after:content-[''] hover:text-gold-hover"
        >
          <span className="link-draw relative z-10 pb-0.5">Conhecer a área</span>
          <span className="sr-only">: {area.title}</span>
          <ArrowUpRight
            className="relative z-10 size-4 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  )
}

export function PracticeAreas() {
  const actions = useSiteActions()

  return (
    <section id="atuacao" aria-labelledby="atuacao-title" className="relative overflow-clip bg-obsidian py-24 sm:py-32 lg:py-40">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgb(198_168_124/0.08),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="container-luxe relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            label="Áreas de Atuação"
            titleId="atuacao-title"
            title={['Seis frentes,', <>uma mesma <em>visão.</em></>]}
          />
          <p className="max-w-sm text-[1rem] leading-relaxed text-mist lg:pb-3">
            Atuação integrada em áreas estratégicas do direito, com abordagem consultiva, preventiva e, quando necessário,
            contenciosa.
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-6 lg:gap-5">
          {firmData.practiceAreas.map((area, index) => (
            <AreaCard key={area.id} area={area} index={index} onOpen={() => actions?.openArea(area.id)} />
          ))}
        </div>
      </div>
    </section>
  )
}
