import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Info } from 'lucide-react'
import { SectionHeading } from './ui/SectionHeading.tsx'
import { Portrait } from './ui/Portrait.tsx'
import { Pending } from './ui/Pending.tsx'
import { Reveal } from './ui/Reveal.tsx'
import { EASE_LUXE, VIEWPORT_ONCE } from '../lib/motion.ts'
import { firmData, getPracticeArea, isFilled } from '../config/firmData.ts'
import type { Partner } from '../config/types.ts'

const PartnerModal = lazy(() => import('./PartnerModal.tsx'))

const hasPendingProfiles = firmData.partners.some((partner) => !isFilled(partner.name))

function PartnerCard({ partner, index, onOpen }: { partner: Partner; index: number; onOpen: () => void }) {
  const configured = isFilled(partner.name)

  return (
    <motion.article
      className="group relative"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 1, delay: index * 0.1, ease: EASE_LUXE }}
    >
      <div className="relative">
        <Portrait partner={partner} className="aspect-[4/5] rounded-[24px] border border-line" />
        <span
          className="pointer-events-none absolute inset-3 rounded-[18px] border border-gold/0 transition-[border-color,inset] duration-700 ease-[var(--ease-luxe)] group-hover:inset-4 group-hover:border-gold/35"
          aria-hidden="true"
        />
        <span className="absolute left-5 top-5 font-mono text-[0.68rem] tracking-[0.14em] text-gold/80">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="mt-6">
        <p className="eyebrow text-gold">{partner.role}</p>
        <h3 className="mt-3 font-display text-[1.95rem] font-medium leading-tight text-ivory">
          {configured ? partner.name : <span className="text-ivory/70">Nome a configurar</span>}
        </h3>
        <div className="mt-2">
          {isFilled(partner.oab) ? (
            <p className="font-mono text-[0.75rem] tracking-[0.06em] text-mist">{partner.oab}</p>
          ) : (
            <Pending label="Inscrição na OAB a configurar" />
          )}
        </div>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Áreas de atuação">
          {partner.areas.map((id) => {
            const area = getPracticeArea(id)
            return area ? (
              <li key={id} className="rounded-full border border-line px-3 py-1 text-[0.75rem] text-mist">
                {area.shortTitle}
              </li>
            ) : null
          })}
        </ul>
        <button
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-[0.88rem] font-medium text-gold transition-colors hover:text-gold-hover"
        >
          <span className="link-draw pb-0.5">Ver perfil completo</span>
          <span className="sr-only">: {configured ? partner.name : partner.role}</span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  )
}

export function PartnersSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const selected = firmData.partners.find((partner) => partner.id === selectedId) ?? null

  return (
    <section id="equipe" aria-labelledby="equipe-title" className="relative overflow-clip bg-obsidian py-24 sm:py-32 lg:py-40">
      <div
        className="pointer-events-none absolute -left-40 top-20 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(198_168_124/0.07),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="container-luxe relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="05"
            label="Sócios & Equipe"
            titleId="equipe-title"
            title={['Pessoas por trás', <>de cada <em>estratégia.</em></>]}
          />
          <p className="max-w-sm text-[1rem] leading-relaxed text-mist lg:pb-3">
            Profissionais dedicados a compreender cada contexto com rigor técnico, discrição e responsabilidade.
          </p>
        </div>

        {hasPendingProfiles ? (
          <Reveal delay={0.15}>
            <p className="mt-12 flex max-w-3xl gap-3 rounded-2xl border border-dashed border-line-strong bg-surface/50 p-5 text-[0.88rem] leading-relaxed text-mist">
              <Info className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              Perfis em configuração. Nomes, inscrições na OAB, formação acadêmica e fotografias dos profissionais serão
              publicados somente após validação das informações.
            </p>
          </Reveal>
        ) : null}

        <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {firmData.partners.map((partner, index) => (
            <PartnerCard
              key={partner.id}
              partner={partner}
              index={index}
              onOpen={() => {
                setSelectedId(partner.id)
                setOpen(true)
              }}
            />
          ))}
        </div>
      </div>

      {selected ? (
        <Suspense fallback={null}>
          <PartnerModal partner={selected} open={open} onClose={() => setOpen(false)} />
        </Suspense>
      ) : null}
    </section>
  )
}
