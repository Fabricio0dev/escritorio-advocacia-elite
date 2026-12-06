import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useScroll, useSpring } from 'framer-motion'
import { ClipPanel } from './ui/ClipPanel.tsx'
import { SectionHeading } from './ui/SectionHeading.tsx'
import { cn } from '../lib/cn.ts'
import { EASE_LUXE } from '../lib/motion.ts'
import { firmData } from '../config/firmData.ts'
import type { MethodStep } from '../config/types.ts'

const { methodology } = firmData

interface StepProps {
  step: MethodStep
  index: number
  active: boolean
  onActive: (index: number) => void
}

function Step({ step, index, onActive, active }: StepProps) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  const reached = useInView(ref, { once: true, margin: '0px 0px -40% 0px' })

  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])

  return (
    <li ref={ref} className="relative pb-16 pl-14 last:pb-0 sm:pl-20 lg:pb-24">
      <span className="absolute left-[11px] top-1.5 flex size-[13px] items-center justify-center sm:left-[19px]" aria-hidden="true">
        <span
          className={cn(
            'absolute inset-0 rounded-full border transition-[background-color,border-color] duration-700',
            reached ? 'border-gold-ink bg-gold' : 'border-graphite/30 bg-paper',
          )}
        />
        {active ? (
          <motion.span
            layoutId="timeline-ring"
            className="absolute -inset-2 rounded-full border border-gold-ink/40"
            transition={{ duration: 0.6, ease: EASE_LUXE }}
          />
        ) : null}
      </span>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 0.9, ease: EASE_LUXE }}
      >
        <span className="eyebrow text-gold-ink">Etapa {step.index}</span>
        <h3 className="mt-4 font-display text-[2rem] font-semibold leading-[1.05] text-graphite sm:text-[2.6rem]">{step.title}</h3>
        <p className="mt-4 max-w-xl text-[1.02rem] leading-[1.8] text-stone">{step.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {step.activities.map((activity) => (
            <li
              key={activity}
              className="rounded-full border border-graphite/15 bg-paper-3 px-3.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-graphite/75"
            >
              {activity}
            </li>
          ))}
        </ul>
      </motion.div>
    </li>
  )
}

export function MethodologyTimeline() {
  const listRef = useRef<HTMLOListElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.6', 'end 0.55'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section id="metodologia" aria-labelledby="metodologia-title" className="relative bg-ink">
      <ClipPanel className="tone-light bg-paper text-graphite">
        <div className="pointer-events-none absolute inset-0 bg-architect-grid-light opacity-60 mask-fade-b" aria-hidden="true" />
        <div className="container-luxe relative grid gap-16 py-24 sm:py-32 lg:grid-cols-12 lg:gap-10 lg:py-40">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                tone="light"
                index="04"
                label="Metodologia"
                titleId="metodologia-title"
                title={['Arquitetura', <>de Defesa</>, <em key="estrategia">&amp; Estratégia</em>]}
                intro={methodology.intro}
              />
              <div className="mt-14 hidden items-end gap-6 lg:flex" aria-hidden="true">
                <div className="relative h-[7.5rem] w-[11rem] overflow-clip">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={activeIndex}
                      className="absolute inset-0 font-display text-[8rem] font-medium leading-none text-outline-ink"
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '-100%', opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE_LUXE }}
                    >
                      {methodology.steps[activeIndex].index}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="pb-4">
                  <span className="eyebrow text-stone">Etapa atual</span>
                  <p className="mt-2 max-w-[12rem] font-display text-xl font-semibold leading-tight text-graphite">
                    {methodology.steps[activeIndex].title}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <span className="absolute bottom-0 left-[17px] top-2 w-px bg-graphite/12 sm:left-[25px]" aria-hidden="true" />
            <motion.span
              className="absolute bottom-0 left-[17px] top-2 w-px origin-top bg-gradient-to-b from-gold-ink via-gold to-gold sm:left-[25px]"
              style={{ scaleY: progress }}
              aria-hidden="true"
            />
            <ol ref={listRef} className="relative">
              {methodology.steps.map((step, index) => (
                <Step key={step.index} step={step} index={index} active={activeIndex === index} onActive={setActiveIndex} />
              ))}
            </ol>
          </div>
        </div>
      </ClipPanel>
    </section>
  )
}
