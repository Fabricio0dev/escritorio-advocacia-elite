import type { ReactNode } from 'react'
import { cn } from '../../lib/cn.ts'
import { DrawLine, LineReveal, Reveal } from './Reveal.tsx'

interface SectionHeadingProps {
  index: string
  label: string
  /** Cada item é uma linha revelada separadamente. Use <em> para o itálico editorial. */
  title: ReactNode[]
  intro?: ReactNode
  tone?: 'dark' | 'light'
  align?: 'left' | 'center'
  className?: string
  titleId?: string
  titleClassName?: string
}

/** Cabeçalho editorial padrão das seções: índice, rótulo, título revelado por linhas e introdução. */
export function SectionHeading({
  index,
  label,
  title,
  intro,
  tone = 'dark',
  align = 'left',
  className,
  titleId,
  titleClassName,
}: SectionHeadingProps) {
  const light = tone === 'light'
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', className)}>
      <div className={cn('flex items-center gap-4', align === 'center' && 'justify-center')}>
        <span className={cn('eyebrow', light ? 'text-gold-ink' : 'text-gold')}>{index}</span>
        <DrawLine className={cn('h-px w-10', light ? 'bg-gold-ink/50' : 'bg-gold/50')} />
        <span className={cn('eyebrow', light ? 'text-stone' : 'text-mist')}>{label}</span>
      </div>
      <div id={titleId}>
        <LineReveal
          lines={title}
          className={cn(
            'mt-7 font-display text-[clamp(2.4rem,5.4vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.015em]',
            light ? 'text-graphite' : 'text-ivory',
            titleClassName,
          )}
        />
      </div>
      {intro ? (
        <Reveal delay={0.2}>
          <p
            className={cn(
              'mt-7 max-w-xl text-[1.0625rem] leading-relaxed',
              light ? 'text-stone' : 'text-mist',
              align === 'center' && 'mx-auto',
            )}
          >
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
