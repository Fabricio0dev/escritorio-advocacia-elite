import { motion, useInView, type HTMLMotionProps } from 'framer-motion'
import { Fragment, useRef, type ElementType, type ReactNode } from 'react'
import { DURATION, EASE_LUXE, VIEWPORT_ONCE } from '../../lib/motion.ts'

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  delay?: number
  /** Deslocamento vertical inicial, em px. */
  y?: number
  /** Quando definido, a animação é controlada externamente em vez de pela viewport. */
  trigger?: boolean
}

/** Entrada suave com fade e deslocamento — anima apenas `opacity` e `transform`. */
export function Reveal({ children, delay = 0, y = 28, trigger, ...rest }: RevealProps) {
  const controlled = trigger !== undefined
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      {...(controlled
        ? { animate: trigger ? { opacity: 1, y: 0 } : { opacity: 0, y } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT_ONCE })}
      transition={{ duration: DURATION.slow, delay, ease: EASE_LUXE }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

interface LineRevealProps {
  lines: ReactNode[]
  as?: ElementType
  id?: string
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
  trigger?: boolean
}

/**
 * Revelação tipográfica por linhas: cada linha sobe de dentro de uma máscara (`overflow: hidden`).
 *
 * A visibilidade é observada no elemento do título, e não em cada linha: deslocada para fora
 * da máscara, a linha fica recortada pelo `overflow: hidden` e o IntersectionObserver nunca a
 * consideraria visível.
 */
export function LineReveal({
  lines,
  as: Tag = 'h2',
  id,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  trigger,
}: LineRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, VIEWPORT_ONCE)
  const shown = trigger ?? inView
  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, index) => (
        <Fragment key={index}>
          {/* Espaço real entre as linhas: mantém o texto correto para leitores de tela e buscadores. */}
          {index > 0 ? ' ' : null}
          <span className={`block overflow-clip pb-[0.08em] -mb-[0.08em] ${lineClassName ?? ''}`}>
            <motion.span
              className="block will-change-transform"
              initial={{ y: '108%' }}
              animate={{ y: shown ? '0%' : '108%' }}
              transition={{ duration: DURATION.slow, delay: delay + index * stagger, ease: EASE_LUXE }}
            >
              {line}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}

/** Linha editorial que se desenha da esquerda para a direita. */
export function DrawLine({
  className,
  delay = 0,
  trigger,
  vertical = false,
}: {
  className?: string
  delay?: number
  trigger?: boolean
  vertical?: boolean
}) {
  const axis = vertical ? 'scaleY' : 'scaleX'
  const controlled = trigger !== undefined
  return (
    <motion.span
      aria-hidden="true"
      className={`block ${vertical ? 'origin-top' : 'origin-left'} ${className ?? ''}`}
      initial={{ [axis]: 0 }}
      {...(controlled
        ? { animate: { [axis]: trigger ? 1 : 0 } }
        : { whileInView: { [axis]: 1 }, viewport: VIEWPORT_ONCE })}
      transition={{ duration: DURATION.cinematic, delay, ease: EASE_LUXE }}
    />
  )
}
