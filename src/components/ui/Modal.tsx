import { AnimatePresence, motion, useIsPresent } from 'framer-motion'
import { useEffect, useRef, type MouseEvent, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '../../lib/cn.ts'
import { EASE_CURTAIN, EASE_LUXE } from '../../lib/motion.ts'
import { lockScroll } from '../../lib/scrollLock.ts'
import { useFocusTrap } from '../../hooks/useFocusTrap.ts'
import { useIsDesktop } from '../../hooks/useMediaQuery.ts'

type ModalVariant = 'drawer' | 'dialog' | 'reader'

interface ModalProps {
  open: boolean
  onClose: () => void
  labelledBy: string
  describedBy?: string
  variant?: ModalVariant
  tone?: 'dark' | 'light'
  children: ReactNode
  panelClassName?: string
  initialFocus?: RefObject<HTMLElement | null>
  /** Ref opcional para o container rolável (ex.: barra de progresso de leitura). */
  scrollRef?: RefObject<HTMLDivElement | null>
}

/**
 * Modal acessível: portal, foco preso, Escape, clique no fundo, bloqueio de rolagem,
 * raiz `inert` e animações de entrada/saída com AnimatePresence.
 */
export function Modal(props: ModalProps) {
  return createPortal(
    <AnimatePresence>{props.open ? <ModalContent key="modal" {...props} /> : null}</AnimatePresence>,
    document.body,
  )
}

function ModalContent({
  onClose,
  labelledBy,
  describedBy,
  variant = 'dialog',
  tone = 'dark',
  children,
  panelClassName,
  initialFocus,
  scrollRef,
}: ModalProps) {
  const isPresent = useIsPresent()
  const isDesktop = useIsDesktop()
  const containerRef = useRef<HTMLDivElement>(null)
  const localScrollRef = useRef<HTMLDivElement>(null)
  const panelRef = scrollRef ?? localScrollRef

  useEffect(() => {
    if (!isPresent) return
    return lockScroll({ inertRoot: true })
  }, [isPresent])

  useFocusTrap(containerRef, isPresent, { onEscape: onClose, initialFocus })

  const handleBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  const panelMotion =
    variant === 'drawer'
      ? isDesktop
        ? { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } }
        : { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } }
      : variant === 'reader' && !isDesktop
        ? { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } }
        : {
            initial: { opacity: 0, y: 36, scale: 0.985 },
            animate: { opacity: 1, y: 0, scale: 1 },
            exit: { opacity: 0, y: 24, scale: 0.985 },
          }

  return (
    <div ref={containerRef} className="fixed inset-0 z-[90]">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-obsidian/75 backdrop-blur-[6px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: EASE_LUXE }}
      />
      <div
        className={cn(
          'absolute inset-0 flex',
          variant === 'drawer' && 'items-end justify-end lg:items-stretch',
          variant === 'dialog' && 'items-end justify-center sm:items-center sm:p-6',
          variant === 'reader' && 'items-end justify-center lg:items-center lg:p-6',
        )}
        onMouseDown={handleBackdrop}
      >
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          tabIndex={-1}
          data-lenis-prevent
          className={cn(
            'relative w-full overflow-y-auto overscroll-contain outline-none',
            tone === 'dark'
              ? 'border-line bg-surface text-ivory shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)]'
              : 'tone-light border-line-dark bg-paper text-graphite shadow-[0_40px_120px_-30px_rgb(0_0_0/0.75)]',
            variant === 'drawer' &&
              'max-h-[92svh] rounded-t-[28px] border-t lg:h-full lg:max-h-none lg:w-[min(680px,94vw)] lg:rounded-none lg:rounded-l-[32px] lg:border-l lg:border-t-0',
            variant === 'dialog' && 'max-h-[94svh] rounded-t-[28px] border sm:max-w-2xl sm:rounded-[28px]',
            variant === 'reader' && 'h-[94svh] rounded-t-[28px] border lg:h-[92svh] lg:max-w-4xl lg:rounded-[28px]',
            panelClassName,
          )}
          {...panelMotion}
          transition={{ duration: variant === 'drawer' ? 0.75 : 0.6, ease: variant === 'drawer' ? EASE_CURTAIN : EASE_LUXE }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}

export function ModalCloseButton({
  onClose,
  label = 'Fechar',
  tone = 'dark',
  className,
}: {
  onClose: () => void
  label?: string
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label={label}
      className={cn(
        'group/close inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-300',
        tone === 'dark'
          ? 'border-line-strong text-ivory hover:border-gold hover:bg-gold/10 hover:text-gold-hover'
          : 'border-graphite/20 text-graphite hover:border-gold-ink hover:text-gold-ink',
        className,
      )}
    >
      <X className="size-[18px] transition-transform duration-500 ease-[var(--ease-luxe)] group-hover/close:rotate-90" aria-hidden="true" />
    </button>
  )
}
