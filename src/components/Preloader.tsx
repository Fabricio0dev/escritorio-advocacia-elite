import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Monogram } from './ui/Monogram.tsx'
import { EASE_CURTAIN, EASE_LUXE } from '../lib/motion.ts'
import { lockScroll } from '../lib/scrollLock.ts'
import { firmData } from '../config/firmData.ts'

const PANELS = 5
const DRAW_DURATION = 0.95
const CURTAIN_START = 1.05
const CURTAIN_DURATION = 0.6
const CURTAIN_STAGGER = 0.045

/**
 * Abertura cinematográfica (~1,7 s): o monograma V&A é desenhado em traços dourados
 * e cortinas verticais se abrem revelando a Hero. Não bloqueia a renderização do conteúdo.
 */
export function Preloader({ onReveal }: { onReveal: () => void }) {
  const [phase, setPhase] = useState<'drawing' | 'opening' | 'done'>('drawing')

  useEffect(() => {
    const release = lockScroll()
    const openTimer = window.setTimeout(() => {
      setPhase('opening')
      release()
      onReveal()
    }, CURTAIN_START * 1000)
    const doneTimer = window.setTimeout(
      () => setPhase('done'),
      (CURTAIN_START + CURTAIN_DURATION + CURTAIN_STAGGER * PANELS + 0.1) * 1000,
    )
    return () => {
      window.clearTimeout(openTimer)
      window.clearTimeout(doneTimer)
      release()
    }
  }, [onReveal])

  if (phase === 'done') return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <div className="absolute inset-0 flex">
        {Array.from({ length: PANELS }, (_, i) => (
          <motion.div
            key={i}
            className="relative h-full flex-1 bg-obsidian"
            initial={{ y: '0%' }}
            animate={phase === 'opening' ? { y: '-101%' } : { y: '0%' }}
            transition={{ duration: CURTAIN_DURATION, delay: i * CURTAIN_STAGGER, ease: EASE_CURTAIN }}
          >
            {i > 0 ? <span className="absolute inset-y-0 left-0 w-px bg-gold/[0.08]" /> : null}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {phase === 'drawing' ? (
          <motion.div
            key="mark"
            className="absolute inset-0 flex flex-col items-center justify-center"
            exit={{ opacity: 0, y: -14, transition: { duration: 0.35, ease: EASE_LUXE } }}
          >
            <Monogram size={132} strokeWidth={1.2} draw duration={DRAW_DURATION} className="text-gold" />
            <motion.p
              className="mt-8 font-display text-[1.35rem] font-medium tracking-[0.04em] text-ivory"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6, ease: EASE_LUXE }}
            >
              {firmData.name}
            </motion.p>
            <motion.span
              className="mt-4 block h-px w-24 origin-center bg-gold/60"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.55, duration: 0.6, ease: EASE_LUXE }}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
