import { Modal, ModalCloseButton } from './ui/Modal.tsx'
import { Monogram } from './ui/Monogram.tsx'
import { ConciergeWizard } from './ConciergeWizard.tsx'

interface ConsultationModalProps {
  open: boolean
  onClose: () => void
  initialArea?: string
  /** Muda a cada abertura para reiniciar a triagem (nenhum dado persiste entre aberturas). */
  sessionKey: number
}

/** Concierge Jurídico em modal — acionado pelos CTAs da página. */
export default function ConsultationModal({ open, onClose, initialArea, sessionKey }: ConsultationModalProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="consultation-title" describedBy="consultation-desc" variant="dialog">
      <div className="relative overflow-clip">
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgb(198_168_124/0.16),transparent_65%)]"
          aria-hidden="true"
        />
        <div className="relative flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-9">
          <div className="flex items-center gap-4">
            <Monogram size={40} className="shrink-0 text-gold" />
            <div>
              <h2 id="consultation-title" className="font-display text-[1.6rem] font-medium leading-tight text-ivory">
                Concierge Jurídico
              </h2>
              <p id="consultation-desc" className="text-[0.8rem] text-mist">
                Triagem inicial para um primeiro contato com o escritório.
              </p>
            </div>
          </div>
          <ModalCloseButton onClose={onClose} label="Fechar triagem" />
        </div>
        <div className="relative px-6 py-7 sm:px-9 sm:py-8">
          <ConciergeWizard key={sessionKey} initialArea={initialArea} compact />
        </div>
      </div>
    </Modal>
  )
}
