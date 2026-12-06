import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PointerEvent, ReactNode } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { buttonClasses, type ButtonSize, type ButtonVariant } from '../../lib/buttonStyles.ts'
import { useFinePointer } from '../../hooks/useMediaQuery.ts'

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Ícone de seta à direita. `external` usa seta diagonal. */
  arrow?: boolean | 'external'
  /** Efeito magnético discreto em dispositivos com cursor. */
  magnetic?: boolean
  children: ReactNode
}

function Arrow({ type }: { type: true | 'external' }) {
  const Icon = type === 'external' ? ArrowUpRight : ArrowRight
  return (
    <span className="relative inline-flex size-4 shrink-0 overflow-clip" aria-hidden="true">
      <Icon className="absolute inset-0 size-4 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover/btn:translate-x-[120%]" />
      <Icon className="absolute inset-0 size-4 -translate-x-[120%] transition-transform duration-500 ease-[var(--ease-luxe)] group-hover/btn:translate-x-0" />
    </span>
  )
}

/** Envolve um elemento com atração magnética sutil em direção ao cursor. */
export function Magnetic({ children, strength = 0.22, enabled = true }: { children: ReactNode; strength?: number; enabled?: boolean }) {
  const finePointer = useFinePointer()
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })
  const active = enabled && finePointer && !reduce

  const handleMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (!active) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      className="inline-flex"
      style={active ? { x: springX, y: springY } : undefined}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  )
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  variant = 'primary',
  size = 'md',
  arrow,
  magnetic = false,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const button = (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      <span className="relative z-10 inline-flex items-center gap-3">
        {children}
        {arrow ? <Arrow type={arrow} /> : null}
      </span>
    </button>
  )
  return magnetic ? <Magnetic>{button}</Magnetic> : button
}

type ButtonLinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  arrow,
  magnetic = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const link = (
    <a className={buttonClasses(variant, size, className)} {...rest}>
      <span className="relative z-10 inline-flex items-center gap-3">
        {children}
        {arrow ? <Arrow type={arrow} /> : null}
      </span>
    </a>
  )
  return magnetic ? <Magnetic>{link}</Magnetic> : link
}
