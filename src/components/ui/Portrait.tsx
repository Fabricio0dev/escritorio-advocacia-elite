import { useState } from 'react'
import { cn } from '../../lib/cn.ts'
import { isFilled } from '../../config/firmData.ts'
import { sitePath } from '../../config/navigation.ts'
import type { Partner } from '../../config/types.ts'
import { Monogram } from './Monogram.tsx'

/**
 * Retrato editorial em preto e branco com tonalidade quente no hover.
 * Sem fotografia (ou se o arquivo falhar), exibe uma composição gráfica — nunca uma imagem quebrada.
 */
export function Portrait({ partner, className, priority = false }: { partner: Partner; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  const hasPhoto = isFilled(partner.photo) && !failed

  return (
    <div className={cn('relative overflow-clip bg-surface', className)}>
      {hasPhoto ? (
        <>
          <img
            src={sitePath(partner.photo)}
            alt={partner.photoAlt || `Retrato de ${partner.name}`}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover grayscale contrast-[1.06] transition-[filter,transform] duration-[1200ms] ease-[var(--ease-luxe)] group-hover:scale-[1.035] group-hover:grayscale-[0.55] group-hover:sepia-[0.28]"
          />
          <span
            className="pointer-events-none absolute inset-0 bg-gold opacity-0 mix-blend-color transition-opacity duration-1000 group-hover:opacity-[0.14]"
            aria-hidden="true"
          />
        </>
      ) : (
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-b from-surface-2 via-surface to-ink" />
          <div className="absolute inset-0 bg-architect-grid opacity-50 mask-radial-fade" />
          <svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full text-gold">
            <path d="M70 400 V200 A90 90 0 0 1 250 200 V400" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path d="M92 400 V204 A68 68 0 0 1 228 204 V400" fill="none" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line x1="0" y1="352" x2="320" y2="352" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 pb-6 transition-transform duration-1000 ease-[var(--ease-luxe)] group-hover:-translate-y-1">
            <Monogram size={64} strokeWidth={1.1} className="text-gold/80" />
            <span className="eyebrow text-[0.6rem] text-mist">Fotografia a configurar</span>
          </div>
          <span
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gold/[0.08] to-transparent opacity-0 transition-opacity duration-1000 group-hover:opacity-100"
          />
        </div>
      )}
    </div>
  )
}
