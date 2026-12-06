import { motion } from 'framer-motion'
import { Info } from 'lucide-react'
import { Modal, ModalCloseButton } from './ui/Modal.tsx'
import { Button } from './ui/Button.tsx'
import { CardPattern } from './ui/CardPattern.tsx'
import { areaIcons } from './ui/icons.ts'
import { EASE_LUXE } from '../lib/motion.ts'
import { firmData } from '../config/firmData.ts'
import type { PracticeArea } from '../config/types.ts'

interface AreaDetailModalProps {
  area: PracticeArea | null
  open: boolean
  onClose: () => void
  onConsult: (areaId: string) => void
}

function Block({ title, items, delay }: { title: string; items: string[]; delay: number }) {
  return (
    <motion.div
      className="border-t border-line pt-6"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: EASE_LUXE }}
    >
      <h3 className="eyebrow text-gold">{title}</h3>
      <ul className="mt-5 flex flex-col gap-3.5">
        {items.map((item) => (
          <li key={item} className="flex gap-4 text-[0.97rem] leading-relaxed text-ivory/90">
            <span className="mt-[0.7em] h-px w-4 shrink-0 bg-gold/70" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

/** Painel lateral com o detalhamento de uma área de atuação. */
export default function AreaDetailModal({ area, open, onClose, onConsult }: AreaDetailModalProps) {
  if (!area) return null
  const Icon = areaIcons[area.icon]

  return (
    <Modal open={open} onClose={onClose} labelledBy="area-modal-title" describedBy="area-modal-summary" variant="drawer">
      <div className="relative flex min-h-full flex-col">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-surface/90 px-6 py-4 backdrop-blur-lg sm:px-10">
          <span className="eyebrow text-mist">
            Área de atuação <span className="text-gold">{area.index}</span>
          </span>
          <ModalCloseButton onClose={onClose} label="Fechar detalhes da área" />
        </div>

        <div className="relative overflow-clip px-6 pb-10 pt-10 sm:px-10">
          <CardPattern pattern={area.pattern} className="opacity-50 [mask-image:linear-gradient(to_top_left,#000_10%,transparent_65%)]" />
          <div className="relative">
            <motion.span
              layoutId={`area-icon-${area.id}`}
              className="flex size-16 items-center justify-center rounded-2xl border border-line-strong bg-obsidian/70 text-gold"
            >
              <Icon className="size-7" strokeWidth={1.3} aria-hidden="true" />
            </motion.span>
            <motion.h2
              id="area-modal-title"
              className="mt-8 font-display text-[2.4rem] font-medium leading-[1.02] tracking-[-0.01em] text-ivory sm:text-[3rem]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: EASE_LUXE }}
            >
              {area.title}
            </motion.h2>
            <motion.p
              id="area-modal-summary"
              className="mt-5 max-w-lg text-[1.02rem] leading-relaxed text-mist"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: EASE_LUXE }}
            >
              {area.summary}
            </motion.p>
          </div>
        </div>

        <div className="flex flex-col gap-10 px-6 pb-12 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: EASE_LUXE }}
          >
            <h3 className="eyebrow text-gold">O que envolve</h3>
            <p className="mt-4 font-display text-[1.45rem] leading-[1.4] text-ivory/95">{area.overview}</p>
          </motion.div>

          <Block title="Atuação preventiva" items={area.preventive} delay={0.42} />
          <Block title="Atuação consultiva" items={area.advisory} delay={0.48} />
          {area.litigation && area.litigation.length > 0 ? (
            <Block title="Atuação contenciosa" items={area.litigation} delay={0.54} />
          ) : null}

          <motion.div
            className="border-t border-line pt-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: EASE_LUXE }}
          >
            <h3 className="eyebrow text-gold">Contextos de atendimento</h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {area.contexts.map((context) => (
                <li key={context} className="rounded-full border border-line-strong bg-obsidian/40 px-4 py-2 text-[0.86rem] text-ivory/85">
                  {context}
                </li>
              ))}
            </ul>
          </motion.div>

          <p className="flex gap-3 rounded-2xl border border-line bg-obsidian/40 p-5 text-[0.85rem] leading-relaxed text-mist">
            <Info className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
            Descrição de caráter informativo. A atuação em cada caso depende de análise prévia e não representa promessa ou
            garantia de resultado.
          </p>
        </div>

        <div className="sticky bottom-0 z-20 mt-auto border-t border-line bg-surface/92 px-6 py-5 backdrop-blur-lg sm:px-10">
          <Button size="lg" arrow className="w-full" onClick={() => onConsult(area.id)}>
            Iniciar uma consulta sobre esta área
          </Button>
          <p className="mt-3 text-center text-[0.72rem] text-mist">{firmData.name} · Triagem inicial sem armazenamento de dados</p>
        </div>
      </div>
    </Modal>
  )
}
