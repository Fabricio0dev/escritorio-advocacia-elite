import { motion } from 'framer-motion'
import { ClipPanel } from './ui/ClipPanel.tsx'
import { DrawLine, Reveal } from './ui/Reveal.tsx'
import { ScrollWords } from './ui/ScrollWords.tsx'
import { Monogram } from './ui/Monogram.tsx'
import { EASE_LUXE, VIEWPORT_ONCE } from '../lib/motion.ts'
import { firmData } from '../config/firmData.ts'

const { institutional } = firmData

export function InstitutionalSection() {
  return (
    <section id="escritorio" aria-labelledby="escritorio-title" className="relative bg-obsidian">
      <ClipPanel className="tone-light bg-paper text-graphite">
        <div className="pointer-events-none absolute inset-0 bg-architect-grid-light opacity-70 mask-fade-b" aria-hidden="true" />
        <div className="container-luxe relative py-24 sm:py-32 lg:py-40">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-gold-ink">01</span>
            <DrawLine className="h-px w-10 bg-gold-ink/50" />
            <span className="eyebrow text-stone">Posicionamento</span>
          </div>
          <h2 id="escritorio-title" className="sr-only">
            Posicionamento institucional
          </h2>

          <ScrollWords
            text={institutional.statement}
            className="mt-10 max-w-[68rem] font-display text-[clamp(1.95rem,4.3vw,4.1rem)] font-medium leading-[1.12] tracking-[-0.012em] text-graphite"
          />

          <DrawLine className="mt-16 h-px w-full bg-graphite/12 lg:mt-24" />

          <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-4">
              <div className="flex flex-col gap-6 text-[1.02rem] leading-[1.8] text-stone">
                {institutional.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-10 flex items-center gap-4">
                <Monogram size={46} className="text-gold-ink" strokeWidth={1.2} />
                <div className="flex flex-col">
                  <span className="font-display text-lg font-semibold text-graphite">{firmData.name}</span>
                  <span className="eyebrow text-[0.58rem] text-stone">{firmData.tagline}</span>
                </div>
              </div>
            </Reveal>

            <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              {institutional.pillars.map((pillar, index) => (
                <motion.li
                  key={pillar.title}
                  className="group relative border-t border-graphite/12 py-7"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.9, delay: (index % 2) * 0.08 + Math.floor(index / 2) * 0.06, ease: EASE_LUXE }}
                >
                  <span
                    className="absolute -top-px left-0 h-px w-0 bg-gold-ink transition-[width] duration-700 ease-[var(--ease-luxe)] group-hover:w-full"
                    aria-hidden="true"
                  />
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[0.7rem] text-gold-ink">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="font-display text-[1.65rem] font-semibold leading-tight text-graphite">{pillar.title}</h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-stone">{pillar.description}</p>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </ClipPanel>
    </section>
  )
}
