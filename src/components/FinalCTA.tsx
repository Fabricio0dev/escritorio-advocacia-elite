import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Button } from './ui/Button.tsx'
import { LineReveal, Reveal } from './ui/Reveal.tsx'
import { Monogram } from './ui/Monogram.tsx'
import { useSiteActions } from '../context/SiteActions.ts'
import { firmData } from '../config/firmData.ts'

const { finalCta } = firmData

export function FinalCTA() {
  const actions = useSiteActions()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -18, reduce ? 0 : 18])
  const scale = useTransform(scrollYProgress, [0, 0.5], [reduce ? 1 : 0.88, 1])

  const words = finalCta.title.split(' ')
  const split = Math.ceil(words.length / 2)
  const lines = [
    words.slice(0, split).join(' '),
    <em key="em">{words.slice(split).join(' ')}</em>,
  ]

  return (
    <section id="contato" aria-labelledby="contato-title" ref={ref} className="relative isolate overflow-clip bg-obsidian py-28 sm:py-36 lg:py-48">
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[64rem] -translate-x-1/2 -translate-y-1/2 text-gold"
        style={{ rotate, scale }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 800 800" className="h-full w-full">
          {[380, 320, 260, 200].map((r, i) => (
            <circle
              key={r}
              cx="400"
              cy="400"
              r={r}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.06 + i * 0.03}
              strokeDasharray={i % 2 === 0 ? '2 10' : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <line x1="400" y1="0" x2="400" y2="800" stroke="currentColor" strokeOpacity="0.06" />
          <line x1="0" y1="400" x2="800" y2="400" stroke="currentColor" strokeOpacity="0.06" />
        </svg>
      </motion.div>
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(198_168_124/0.16),transparent_62%)]"
        aria-hidden="true"
      />

      <div className="container-luxe flex flex-col items-center text-center">
        <Reveal>
          <Monogram size={58} className="text-gold" strokeWidth={1.1} />
        </Reveal>
        <LineReveal
          id="contato-title"
          lines={lines}
          className="mt-10 max-w-5xl font-display text-[clamp(2.6rem,6.6vw,6.4rem)] font-medium leading-[1] tracking-[-0.02em] text-ivory"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl text-[1.05rem] leading-[1.75] text-mist">{finalCta.lead}</p>
        </Reveal>
        <Reveal delay={0.32}>
          <div className="mt-12 flex flex-col items-center gap-5">
            <Button size="lg" arrow magnetic onClick={() => actions?.openConsultation()}>
              {finalCta.cta}
            </Button>
            <span className="eyebrow text-[0.6rem] text-mist">O primeiro contato não configura contratação</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
