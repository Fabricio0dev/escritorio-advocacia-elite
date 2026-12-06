import type { InputHTMLAttributes, ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'
import { cn } from '../../lib/cn.ts'

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-[0.8rem] leading-snug text-danger">
      <CircleAlert className="mt-px size-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  )
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string
  label: string
  hint?: string
  error?: string
  optional?: boolean
}

export function TextField({ id, label, hint, error, optional, className, ...rest }: TextFieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[0.86rem] font-medium text-ivory">
        {label}
        {optional ? <span className="text-[0.72rem] font-normal text-mist">Opcional</span> : null}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2 block min-h-[3.25rem] w-full rounded-xl border bg-obsidian/55 px-4 text-[0.98rem] text-ivory outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-mist/80',
          'focus:border-gold focus:bg-obsidian/80 focus:shadow-[0_0_0_3px_rgb(198_168_124/0.18)]',
          error ? 'border-danger/70' : 'border-line-strong hover:border-gold/50',
        )}
        {...rest}
      />
      {error ? (
        <FieldError id={`${id}-error`}>{error}</FieldError>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-[0.76rem] text-mist">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

interface ChoiceProps {
  name: string
  value: string
  checked: boolean
  onSelect: (value: string) => void
  label: string
  description?: string
  meta?: string
  dataField?: string
  compact?: boolean
}

/** Opção de rádio estilizada como card — mantém semântica e navegação por teclado nativas. */
export function Choice({ name, value, checked, onSelect, label, description, meta, dataField, compact = false }: ChoiceProps) {
  return (
    <label
      className={cn(
        'group/choice relative flex cursor-pointer items-start gap-3.5 rounded-2xl border bg-obsidian/40 transition-[border-color,background-color,box-shadow] duration-300',
        'has-[:focus-visible]:shadow-[0_0_0_2px_rgb(198_168_124/0.65)]',
        compact ? 'p-3.5' : 'p-4',
        checked ? 'border-gold bg-gold/[0.08]' : 'border-line hover:border-line-strong hover:bg-obsidian/70',
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onSelect(value)}
        data-field={dataField}
        className="peer sr-only"
      />
      <span
        className={cn(
          'mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300',
          checked ? 'border-gold' : 'border-mist/50 group-hover/choice:border-gold/60',
        )}
        aria-hidden="true"
      >
        <span className={cn('size-2 rounded-full bg-gold transition-transform duration-300', checked ? 'scale-100' : 'scale-0')} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="flex items-baseline gap-2.5">
          {meta ? <span className="font-mono text-[0.66rem] text-gold/80">{meta}</span> : null}
          <span className={cn('font-medium leading-snug', compact ? 'text-[0.88rem]' : 'text-[0.94rem]', checked ? 'text-ivory' : 'text-ivory/90')}>
            {label}
          </span>
        </span>
        {description ? <span className="mt-1 text-[0.8rem] leading-snug text-mist">{description}</span> : null}
      </span>
    </label>
  )
}
