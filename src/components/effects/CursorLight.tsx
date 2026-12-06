import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useFinePointer } from '../../hooks/useMediaQuery.ts'

/**
 * Luz ambiente que acompanha o cursor com suavidade.
 * Renderizada apenas em dispositivos com cursor preciso e sem preferência por movimento reduzido.
 */
export function CursorLight() {
  const finePointer = useFinePointer()
  const reduce = useReducedMotion()
  const enabled = finePointer && !reduce

  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const springX = useSpring(x, { stiffness: 70, damping: 20, mass: 0.8 })
  const springY = useSpring(y, { stiffness: 70, damping: 20, mass: 0.8 })
  const opacity = useMotionValue(0)
  const springOpacity = useSpring(opacity, { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (!enabled) return
    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      opacity.set(1)
    }
    const handleLeave = () => opacity.set(0)
    window.addEventListener('pointermove', handleMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.documentElement.removeEventListener('pointerleave', handleLeave)
    }
  }, [enabled, x, y, opacity])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] size-[720px] rounded-full mix-blend-soft-light"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
        opacity: springOpacity,
        background: 'radial-gradient(circle, rgb(222 195 155 / 0.22) 0%, rgb(198 168 124 / 0.08) 35%, transparent 65%)',
      }}
    />
  )
}
