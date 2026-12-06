import { motion } from 'framer-motion'
import { EASE_LUXE } from '../../lib/motion.ts'
import { firmData } from '../../config/firmData.ts'

interface MonogramProps {
  size?: number
  className?: string
  strokeWidth?: number
  /** Desenha os traços progressivamente (preloader / hero). */
  draw?: boolean
  /** Atraso inicial do desenho, em segundos. */
  delay?: number
  /** Duração total do desenho, em segundos. */
  duration?: number
  showAmpersand?: boolean
  /** Rótulo acessível. Sem rótulo, o monograma é decorativo. */
  title?: string
}

/**
 * Monograma institucional V&A — traços geométricos paralelos inscritos em um anel duplo.
 * O V e o A compartilham a mesma inclinação, formando uma ligadura arquitetônica.
 */
export function Monogram({
  size = 40,
  className,
  strokeWidth = 1.4,
  draw = false,
  delay = 0,
  duration = 1,
  showAmpersand = true,
  title,
}: MonogramProps) {
  const a11y = title ? { role: 'img' as const, 'aria-label': title } : { 'aria-hidden': true as const }

  const stroke = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'square' as const,
    strokeLinejoin: 'miter' as const,
    vectorEffect: 'non-scaling-stroke' as const,
  }

  const drawn = (start: number, length = 0.6) =>
    draw
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: { delay: delay + start * duration, duration: length * duration, ease: EASE_LUXE },
            opacity: { delay: delay + start * duration, duration: 0.01 },
          },
        }
      : {}

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      {...a11y}
    >
      {title ? <title>{title}</title> : null}
      <motion.circle cx="32" cy="32" r="30" {...stroke} {...drawn(0, 0.75)} />
      <motion.circle cx="32" cy="32" r="26.5" {...stroke} strokeOpacity={0.35} {...drawn(0.12, 0.7)} />
      <motion.polyline points="14,20 24,44 34,20" {...stroke} {...drawn(0.25, 0.5)} />
      <motion.polyline points="30,44 40,20 50,44" {...stroke} {...drawn(0.38, 0.5)} />
      <motion.line x1="33.75" y1="35" x2="46.25" y2="35" {...stroke} {...drawn(0.7, 0.25)} />
      {showAmpersand ? (
        <motion.text
          x="32"
          y="55.5"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="var(--font-display)"
          fontStyle="italic"
          fontSize="8"
          initial={draw ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.8 * duration, duration: 0.4 }}
        >
          &amp;
        </motion.text>
      ) : null}
    </svg>
  )
}

/** Logotipo tipográfico completo: monograma + nome + descritor. */
export function Wordmark({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className ?? ''}`}>
      <Monogram size={compact ? 34 : 40} className="shrink-0 text-gold" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="font-display text-[1.15rem] font-semibold tracking-[0.01em] text-ivory xs:text-[1.28rem]">
          {firmData.name}
        </span>
        {!compact ? (
          <span className="eyebrow mt-1.5 text-[0.58rem] text-mist">{firmData.tagline}</span>
        ) : null}
      </span>
    </span>
  )
}
