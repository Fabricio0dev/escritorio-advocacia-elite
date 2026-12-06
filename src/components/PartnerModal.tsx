import type { ReactNode } from 'react'
import { Mail } from 'lucide-react'
import { Modal, ModalCloseButton } from './ui/Modal.tsx'
import { Portrait } from './ui/Portrait.tsx'
import { Pending } from './ui/Pending.tsx'
import { getPracticeArea, isFilled } from '../config/firmData.ts'
import type { Partner } from '../config/types.ts'

function Field({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-line pt-5">
      <h3 className="eyebrow text-gold">{title}</h3>
      <div className="mt-3 text-[0.96rem] leading-relaxed text-ivory/90">{children}</div>
    </div>
  )
}

function List({ items, pending }: { items: string[]; pending: string }) {
  if (items.length === 0) return <Pending label={pending} />
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/70" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Perfil completo de um profissional. */
export default function PartnerModal({ partner, open, onClose }: { partner: Partner; open: boolean; onClose: () => void }) {
  const configured = isFilled(partner.name)

  return (
    <Modal open={open} onClose={onClose} labelledBy="partner-modal-title" variant="dialog" panelClassName="sm:max-w-3xl">
      <div className="grid sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="group relative">
          <Portrait partner={partner} priority className="aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[32rem]" />
          <ModalCloseButton onClose={onClose} label="Fechar perfil" className="absolute right-4 top-4 bg-obsidian/60 backdrop-blur sm:hidden" />
        </div>

        <div className="flex flex-col gap-6 p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-gold">{partner.role}</p>
              <h2 id="partner-modal-title" className="mt-3 font-display text-[2.2rem] font-medium leading-tight text-ivory">
                {configured ? partner.name : 'Perfil a configurar'}
              </h2>
              <div className="mt-2">
                {isFilled(partner.oab) ? (
                  <p className="font-mono text-[0.78rem] tracking-[0.06em] text-mist">{partner.oab}</p>
                ) : (
                  <Pending label="Inscrição na OAB a configurar" />
                )}
              </div>
            </div>
            <ModalCloseButton onClose={onClose} label="Fechar perfil" className="max-sm:hidden" />
          </div>

          <Field title="Apresentação profissional">
            {isFilled(partner.bio) ? <p>{partner.bio}</p> : <Pending label="Apresentação a configurar" />}
          </Field>
          <Field title="Formação acadêmica">
            <List items={partner.education} pending="Formação a configurar" />
          </Field>
          <Field title="Especializações">
            <List items={partner.specializations} pending="Especializações a configurar" />
          </Field>
          <Field title="Áreas de atuação">
            <ul className="flex flex-wrap gap-2">
              {partner.areas.map((id) => {
                const area = getPracticeArea(id)
                return area ? (
                  <li key={id} className="rounded-full border border-line-strong px-3 py-1 text-[0.8rem] text-ivory/85">
                    {area.title}
                  </li>
                ) : null
              })}
            </ul>
          </Field>

          {isFilled(partner.email) || isFilled(partner.linkedin) ? (
            <Field title="Contato profissional">
              <div className="flex flex-wrap gap-4">
                {isFilled(partner.email) ? (
                  <a href={`mailto:${partner.email}`} className="link-draw inline-flex items-center gap-2 text-gold">
                    <Mail className="size-4" aria-hidden="true" />
                    {partner.email}
                  </a>
                ) : null}
                {isFilled(partner.linkedin) ? (
                  <a href={partner.linkedin} target="_blank" rel="noopener noreferrer" className="link-draw text-gold">
                    LinkedIn<span className="sr-only"> (abre em nova aba)</span>
                  </a>
                ) : null}
              </div>
            </Field>
          ) : null}

          {!configured ? (
            <p className="rounded-2xl border border-dashed border-line-strong p-4 text-[0.82rem] leading-relaxed text-mist">
              Perfil demonstrativo. As informações deste profissional serão publicadas após validação.
            </p>
          ) : null}
        </div>
      </div>
    </Modal>
  )
}
