import { motion, useScroll, useSpring } from 'framer-motion'

/** Barra de progresso dourada, extremamente fina, no topo da viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-gold/60 via-gold to-gold-hover"
      style={{ scaleX }}
    />
  )
}
