import { useRef, type ReactNode } from 'react'
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { cn } from '../../lib/cn.ts'

/**
 * Superfície que se expande ao entrar na viewport — transição suave entre
 * seções escuras e claras (anima apenas `clip-path`, sem recálculo de layout).
 */
export function ClipPanel({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.3'] })
  const inset = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 4.5, 0])
  const radius = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 40, 0])
  const clipPath = useMotionTemplate`inset(0 ${inset}% 0 ${inset}% round ${radius}px ${radius}px 0 0)`

  return (
    <motion.div ref={ref} style={{ clipPath }} className={cn('relative', className)}>
      {children}
    </motion.div>
  )
}
