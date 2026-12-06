import { cn } from '../../lib/cn.ts'

/** Marcador discreto para informações institucionais ainda não configuradas. */
export function Pending({ label = 'A configurar', tone = 'dark', className }: { label?: string; tone?: 'dark' | 'light'; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-dashed px-2.5 py-0.5 font-mono text-[0.68rem] tracking-[0.08em]',
        tone === 'dark' ? 'border-line-strong text-mist' : 'border-graphite/25 text-stone',
        className,
      )}
    >
      <span className={cn('size-1 rounded-full', tone === 'dark' ? 'bg-gold/70' : 'bg-gold-ink/70')} aria-hidden="true" />
      {label}
    </span>
  )
}
