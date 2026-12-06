import { cn } from './cn.ts'

export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'dark' | 'outline-dark'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative inline-flex items-center justify-center gap-3 overflow-clip rounded-full text-center font-sans font-medium tracking-[0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-500 ease-[var(--ease-luxe)] disabled:cursor-not-allowed disabled:opacity-45 select-none'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-gold text-graphite shadow-[0_10px_40px_-12px_rgb(198_168_124/0.55)] hover:bg-gold-hover hover:shadow-[0_18px_50px_-14px_rgb(222_195_155/0.7)] active:scale-[0.98]',
  outline:
    'border border-line-strong text-ivory hover:border-gold hover:text-gold-hover hover:bg-gold/[0.06] active:scale-[0.98]',
  ghost: 'text-ivory hover:text-gold-hover',
  dark: 'bg-graphite text-paper hover:bg-surface active:scale-[0.98]',
  'outline-dark':
    'border border-graphite/25 text-graphite hover:border-gold-ink hover:text-gold-ink active:scale-[0.98]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-5 text-[0.8125rem]',
  md: 'min-h-12 px-7 text-[0.9rem]',
  lg: 'min-h-14 px-5 text-[0.9rem] xs:px-8 xs:text-[0.95rem] sm:px-9',
}

export const buttonClasses = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) =>
  cn(base, variants[variant], variant === 'ghost' ? 'px-0 min-h-11' : sizes[size], className)
