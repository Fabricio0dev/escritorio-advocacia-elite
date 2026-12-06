import { cn } from '../../lib/cn.ts'
import type { CardPattern as Pattern } from '../../config/types.ts'
import { CardPattern } from './CardPattern.tsx'

const PATTERNS: Pattern[] = ['grid', 'arches', 'diagonal', 'nodes', 'columns', 'circles']

/** Capa tipográfica gerada para cada publicação — dispensa fotografias de banco de imagens. */
export function ArticleCover({
  index,
  category,
  className,
  large = false,
}: {
  index: number
  category: string
  className?: string
  large?: boolean
}) {
  return (
    <div className={cn('relative isolate overflow-clip bg-surface text-ivory', className)} aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-surface-2 via-surface to-obsidian" />
      <CardPattern
        pattern={PATTERNS[index % PATTERNS.length]}
        className="opacity-55 transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.05]"
      />
      <div className="absolute -right-16 -top-16 size-64 rounded-full bg-[radial-gradient(circle,rgb(198_168_124/0.18),transparent_65%)]" />
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
        <span className="eyebrow text-[0.6rem] text-gold">{category}</span>
        <span
          className={cn(
            'font-display font-medium italic leading-none text-ivory/90 transition-transform duration-1000 ease-[var(--ease-luxe)] group-hover:-translate-y-1',
            large ? 'text-[5.5rem] sm:text-[7.5rem]' : 'text-[4rem]',
          )}
        >
          <span className="mr-1 align-top font-mono text-[0.7rem] not-italic tracking-[0.1em] text-gold">N.º</span>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}
