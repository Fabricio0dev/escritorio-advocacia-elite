import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { EASE_LUXE } from '../lib/motion.ts'
import { buildWhatsAppUrl, GENERIC_CONTACT_MESSAGE } from '../lib/whatsapp.ts'
import { useSiteActions } from '../context/SiteActions.ts'

/**
 * Botão flutuante de contato. Abre o WhatsApp quando o número está configurado;
 * caso contrário, abre o Concierge Jurídico — nunca gera um link inválido.
 */
export function FloatingContact() {
  const actions = useSiteActions()
  const [visible, setVisible] = useState(false)
  const { scrollY } = useScroll()
  const whatsappUrl = buildWhatsAppUrl(GENERIC_CONTACT_MESSAGE)

  useMotionValueEvent(scrollY, 'change', (value) => setVisible(value > window.innerHeight * 0.75))

  const label = whatsappUrl ? 'Falar com o escritório pelo WhatsApp' : 'Iniciar triagem com o escritório'
  const tooltip = whatsappUrl ? 'Fale com o escritório' : 'Iniciar conversa'

  const className =
    'group relative flex size-14 items-center justify-center rounded-full border border-gold/50 bg-obsidian/85 text-gold shadow-[0_18px_50px_-18px_rgb(198_168_124/0.6)] backdrop-blur-xl transition-[border-color,background-color,color] duration-500 hover:border-gold hover:bg-gold hover:text-graphite focus-visible:bg-gold focus-visible:text-graphite'

  const content = (
    <>
      <span className="absolute inset-0 rounded-full border border-gold/40 motion-safe:animate-ping motion-safe:[animation-duration:3s]" aria-hidden="true" />
      <MessageCircle className="relative size-[22px]" strokeWidth={1.5} aria-hidden="true" />
      <span
        role="tooltip"
        className="pointer-events-none absolute right-[calc(100%+0.85rem)] top-1/2 -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full border border-line-strong bg-surface/95 px-4 py-2 text-[0.78rem] font-medium text-ivory opacity-0 shadow-xl backdrop-blur transition-[opacity,transform] duration-400 ease-[var(--ease-luxe)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
      >
        {tooltip}
      </span>
    </>
  )

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.5, ease: EASE_LUXE }}
        >
          {whatsappUrl ? (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={`${label} (abre em nova aba)`} className={className}>
              {content}
            </a>
          ) : (
            <button type="button" aria-label={label} aria-haspopup="dialog" className={className} onClick={() => actions?.openConsultation()}>
              {content}
            </button>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
