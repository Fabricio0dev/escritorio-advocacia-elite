import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, CircleAlert, Copy, LoaderCircle, Mail, MessageCircle, RotateCcw, ShieldCheck } from 'lucide-react'
import { Button, ButtonLink } from './ui/Button.tsx'
import { Choice, FieldError, TextField } from './ui/Field.tsx'
import { cn } from '../lib/cn.ts'
import { EASE_LUXE } from '../lib/motion.ts'
import { formatPhoneBR, telHref } from '../lib/format.ts'
import { buildConciergeMessage, buildWhatsAppUrl } from '../lib/whatsapp.ts'
import { copyText, selectContents } from '../lib/clipboard.ts'
import {
  AREA_OPTIONS,
  STEP_LABELS,
  emptyForm,
  summarize,
  validateStep,
  type ConciergeForm,
  type ConciergeStep,
} from '../lib/concierge.ts'
import { firmData, isFilled } from '../config/firmData.ts'

interface ConciergeWizardProps {
  /** Área pré-selecionada (ex.: a partir do detalhe de uma área). */
  initialArea?: string
  /** Prefixo visual do título da etapa (o modal usa um título próprio). */
  compact?: boolean
}

const COPY_FALLBACK_NOTICE =
  'O navegador não permitiu a cópia automática. O texto da mensagem foi selecionado para que você o copie manualmente.'

const STEP_TITLES = [
  'Qual área melhor descreve sua necessidade?',
  'Como você busca atendimento?',
  'Como podemos retornar o contato?',
] as const

/**
 * Concierge Jurídico — triagem em três etapas.
 * Os dados existem apenas em memória enquanto o componente está aberto:
 * nada é gravado (sem banco de dados, cookies ou localStorage) e nada é enviado pelo site.
 */
export function ConciergeWizard({ initialArea, compact = false }: ConciergeWizardProps) {
  const uid = useId()
  const validInitial = AREA_OPTIONS.some((option) => option.id === initialArea) ? initialArea : undefined
  const firstStep: ConciergeStep = validInitial ? 1 : 0

  const [step, setStep] = useState<ConciergeStep>(firstStep)
  const [form, setForm] = useState<ConciergeForm>(() => emptyForm(validInitial))
  const [attempted, setAttempted] = useState<Partial<Record<ConciergeStep, boolean>>>({})
  const [preparing, setPreparing] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')

  const formRef = useRef<HTMLFormElement>(null)
  const messageRef = useRef<HTMLParagraphElement>(null)
  const shouldFocusHeading = useRef(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((timer) => window.clearTimeout(timer))
  }, [])

  const errors = attempted[step] ? validateStep(step, form) : {}

  const update = <K extends keyof ConciergeForm>(key: K, value: ConciergeForm[K]) =>
    setForm((current) => ({ ...current, [key]: value }))

  const goTo = (target: ConciergeStep) => {
    shouldFocusHeading.current = true
    setStep(target)
  }

  const focusFirstError = (keys: string[]) => {
    const first = keys[0]
    const element = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)
    element?.focus()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (preparing || step === 3) return

    const stepErrors = validateStep(step, form)
    const keys = Object.keys(stepErrors)
    if (keys.length > 0) {
      setAttempted((current) => ({ ...current, [step]: true }))
      requestAnimationFrame(() => focusFirstError(keys))
      return
    }

    if (step === 2) {
      setPreparing(true)
      timers.current.push(
        window.setTimeout(() => {
          setPreparing(false)
          goTo(3)
        }, 520),
      )
      return
    }
    goTo((step + 1) as ConciergeStep)
  }

  const reset = () => {
    setForm(emptyForm(validInitial))
    setAttempted({})
    setCopyState('idle')
    goTo(firstStep)
  }

  const summary = summarize(form)
  const message = buildConciergeMessage(summary)
  const whatsappUrl = step === 3 ? buildWhatsAppUrl(message) : null
  const email = firmData.contact.email
  const emailHref = isFilled(email)
    ? `mailto:${email}?subject=${encodeURIComponent('Primeiro contato — triagem pelo site')}&body=${encodeURIComponent(message)}`
    : null

  const copyMessage = async () => {
    const copied = await copyText(message)
    setCopyState(copied ? 'copied' : 'error')
    if (copied) {
      timers.current.push(window.setTimeout(() => setCopyState('idle'), 2600))
    } else {
      // Sem acesso à área de transferência: deixa o texto selecionado para cópia manual.
      selectContents(messageRef.current)
    }
  }

  const headingRef = (element: HTMLHeadingElement | null) => {
    if (element && shouldFocusHeading.current) {
      shouldFocusHeading.current = false
      element.focus({ preventScroll: true })
    }
  }

  const progress = step === 3 ? 3 : step

  return (
    <div className="relative">
      {/* Progresso */}
      <div className="flex items-center justify-between gap-4">
        <span className="eyebrow text-gold">Triagem inicial</span>
        <span className="font-mono text-[0.7rem] text-mist" aria-hidden="true">
          {step === 3 ? 'Concluída' : `Etapa ${step + 1} de 3`}
        </span>
      </div>
      <ol className="mt-4 grid grid-cols-3 gap-2" aria-label="Progresso da triagem">
        {STEP_LABELS.map((label, index) => {
          const state = index < progress ? 'done' : index === progress ? 'current' : 'todo'
          return (
            <li key={label} aria-current={state === 'current' ? 'step' : undefined}>
              <span className="relative block h-[3px] overflow-clip rounded-full bg-line">
                <motion.span
                  className="absolute inset-0 origin-left rounded-full bg-gold"
                  initial={false}
                  animate={{ scaleX: state === 'todo' ? 0 : state === 'current' ? 0.5 : 1 }}
                  transition={{ duration: 0.6, ease: EASE_LUXE }}
                />
              </span>
              <span
                className={cn(
                  'mt-2.5 flex items-center gap-1.5 text-[0.74rem] transition-colors',
                  state === 'todo' ? 'text-mist/85' : 'text-ivory',
                )}
              >
                {state === 'done' ? <Check className="size-3 text-gold" aria-hidden="true" /> : null}
                {label}
                <span className="sr-only">{state === 'done' ? ' (concluída)' : state === 'current' ? ' (etapa atual)' : ''}</span>
              </span>
            </li>
          )
        })}
      </ol>

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -22 }}
            transition={{ duration: 0.38, ease: EASE_LUXE }}
          >
            {step < 3 ? (
              <h3
                ref={headingRef}
                tabIndex={-1}
                className={cn(
                  'font-display font-medium leading-tight text-ivory outline-none',
                  compact ? 'text-[1.6rem]' : 'text-[1.75rem] sm:text-[2rem]',
                )}
              >
                {STEP_TITLES[step as 0 | 1 | 2]}
              </h3>
            ) : null}

            {step === 0 ? (
              <fieldset className="mt-6" aria-describedby={errors.area ? `${uid}-area-error` : undefined}>
                <legend className="sr-only">Área de interesse</legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {AREA_OPTIONS.map((option, index) => (
                    <Choice
                      key={option.id}
                      name={`${uid}-area`}
                      value={option.id}
                      checked={form.area === option.id}
                      onSelect={(value) => update('area', value)}
                      label={option.label}
                      meta={option.meta}
                      dataField={index === 0 ? 'area' : undefined}
                      compact
                    />
                  ))}
                </div>
                {errors.area ? <FieldError id={`${uid}-area-error`}>{errors.area}</FieldError> : null}
              </fieldset>
            ) : null}

            {step === 1 ? (
              <div className="mt-6 flex flex-col gap-8">
                <fieldset aria-describedby={errors.profile ? `${uid}-profile-error` : undefined}>
                  <legend className="mb-3 text-[0.86rem] font-medium text-ivory">Perfil do atendimento</legend>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {firmData.concierge.profiles.map((option, index) => (
                      <Choice
                        key={option.id}
                        name={`${uid}-profile`}
                        value={option.id}
                        checked={form.profile === option.id}
                        onSelect={(value) => update('profile', value)}
                        label={option.label}
                        description={option.description}
                        dataField={index === 0 ? 'profile' : undefined}
                      />
                    ))}
                  </div>
                  {errors.profile ? <FieldError id={`${uid}-profile-error`}>{errors.profile}</FieldError> : null}
                </fieldset>

                <fieldset aria-describedby={errors.urgency ? `${uid}-urgency-error` : undefined}>
                  <legend className="mb-3 text-[0.86rem] font-medium text-ivory">Categoria de urgência</legend>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {firmData.concierge.urgencies.map((option, index) => (
                      <Choice
                        key={option.id}
                        name={`${uid}-urgency`}
                        value={option.id}
                        checked={form.urgency === option.id}
                        onSelect={(value) => update('urgency', value)}
                        label={option.label}
                        description={option.description}
                        dataField={index === 0 ? 'urgency' : undefined}
                      />
                    ))}
                  </div>
                  {errors.urgency ? <FieldError id={`${uid}-urgency-error`}>{errors.urgency}</FieldError> : null}
                </fieldset>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="mt-6 flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField
                    id={`${uid}-name`}
                    data-field="name"
                    label="Nome"
                    autoComplete="name"
                    value={form.name}
                    maxLength={80}
                    onChange={(event) => update('name', event.target.value)}
                    error={errors.name}
                    placeholder="Como prefere ser chamado(a)"
                  />
                  <TextField
                    id={`${uid}-phone`}
                    data-field="phone"
                    label="Telefone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    value={form.phone}
                    onChange={(event) => update('phone', formatPhoneBR(event.target.value))}
                    error={errors.phone}
                    placeholder="(00) 00000-0000"
                  />
                </div>
                <TextField
                  id={`${uid}-email`}
                  data-field="email"
                  label="E-mail"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  optional
                  value={form.email}
                  maxLength={120}
                  onChange={(event) => update('email', event.target.value)}
                  error={errors.email}
                  placeholder="nome@exemplo.com.br"
                />
                <fieldset aria-describedby={errors.contactTime ? `${uid}-time-error` : undefined}>
                  <legend className="mb-3 text-[0.86rem] font-medium text-ivory">Melhor horário para contato</legend>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {firmData.concierge.contactTimes.map((option, index) => (
                      <Choice
                        key={option.id}
                        name={`${uid}-time`}
                        value={option.id}
                        checked={form.contactTime === option.id}
                        onSelect={(value) => update('contactTime', value)}
                        label={option.label}
                        dataField={index === 0 ? 'contactTime' : undefined}
                        compact
                      />
                    ))}
                  </div>
                  {errors.contactTime ? <FieldError id={`${uid}-time-error`}>{errors.contactTime}</FieldError> : null}
                </fieldset>

                <div>
                  <label
                    className={cn(
                      'flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition-colors has-[:focus-visible]:shadow-[0_0_0_2px_rgb(198_168_124/0.65)]',
                      errors.consent ? 'border-danger/60' : 'border-line hover:border-line-strong',
                    )}
                  >
                    <input
                      type="checkbox"
                      data-field="consent"
                      checked={form.consent}
                      onChange={(event) => update('consent', event.target.checked)}
                      aria-invalid={errors.consent ? true : undefined}
                      aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        'mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-colors',
                        form.consent ? 'border-gold bg-gold text-graphite' : 'border-mist/50',
                      )}
                      aria-hidden="true"
                    >
                      {form.consent ? <Check className="size-3" strokeWidth={3} /> : null}
                    </span>
                    <span className="text-[0.82rem] leading-relaxed text-mist">
                      Estou ciente de que esta triagem não substitui uma consulta jurídica, de que o envio da mensagem não
                      significa aceitação de representação e de que não devo enviar documentos ou informações confidenciais
                      por este canal.
                    </span>
                  </label>
                  {errors.consent ? <FieldError id={`${uid}-consent-error`}>{errors.consent}</FieldError> : null}
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full border border-gold/60 bg-gold/10 text-gold">
                    <Check className="size-5" aria-hidden="true" />
                  </span>
                  <h3 ref={headingRef} tabIndex={-1} className="font-display text-[1.75rem] font-medium leading-tight text-ivory outline-none sm:text-[2rem]">
                    {whatsappUrl ? 'Mensagem pronta para envio' : 'Mensagem preparada'}
                  </h3>
                </div>
                <p className="mt-4 text-[0.92rem] leading-relaxed text-mist">
                  Revise o texto abaixo. {whatsappUrl ? 'O envio só acontece quando você confirmar no WhatsApp.' : ''}
                </p>

                <div className="mt-5 max-h-64 overflow-y-auto rounded-2xl border border-line bg-obsidian/60 p-5" data-lenis-prevent>
                  <p ref={messageRef} className="whitespace-pre-wrap break-words text-[0.86rem] leading-relaxed text-ivory/90 selection:bg-gold/35">
                    {message}
                  </p>
                </div>

                {whatsappUrl ? (
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href={whatsappUrl} target="_blank" rel="noopener noreferrer" size="lg" arrow="external" className="w-full sm:w-auto">
                      <MessageCircle className="size-4" aria-hidden="true" />
                      Abrir WhatsApp
                      <span className="sr-only"> (abre em nova aba)</span>
                    </ButtonLink>
                    <Button variant="outline" size="lg" onClick={copyMessage}>
                      <Copy className="size-4" aria-hidden="true" />
                      {copyState === 'copied' ? 'Mensagem copiada' : 'Copiar mensagem'}
                    </Button>
                  </div>
                ) : (
                  <div className="mt-6">
                    <p className="flex gap-3 rounded-2xl border border-dashed border-line-strong bg-surface/60 p-4 text-[0.84rem] leading-relaxed text-mist">
                      <CircleAlert className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                      <span>
                        <strong className="font-medium text-ivory">Canal de WhatsApp em configuração.</strong> O número oficial do
                        escritório ainda não foi cadastrado; por isso, nenhum link de envio foi gerado e nenhuma informação foi
                        transmitida. Copie a mensagem para utilizá-la em um canal oficial
                        {emailHref || isFilled(firmData.contact.phone) ? ' disponível abaixo.' : ' assim que disponível.'}
                      </span>
                    </p>
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <Button size="lg" onClick={copyMessage}>
                        <Copy className="size-4" aria-hidden="true" />
                        {copyState === 'copied' ? 'Mensagem copiada' : 'Copiar mensagem'}
                      </Button>
                      {emailHref ? (
                        <ButtonLink href={emailHref} variant="outline" size="lg">
                          <Mail className="size-4" aria-hidden="true" />
                          Enviar por e-mail
                        </ButtonLink>
                      ) : null}
                      {isFilled(firmData.contact.phone) ? (
                        <ButtonLink href={telHref(firmData.contact.phone)} variant="outline" size="lg">
                          Ligar para {firmData.contact.phone}
                        </ButtonLink>
                      ) : null}
                    </div>
                  </div>
                )}

                <p className="sr-only" role="status" aria-live="polite">
                  {copyState === 'copied' ? 'Mensagem copiada para a área de transferência.' : ''}
                  {copyState === 'error' ? COPY_FALLBACK_NOTICE : ''}
                </p>
                {copyState === 'error' ? (
                  <FieldError id={`${uid}-copy-error`}>{COPY_FALLBACK_NOTICE}</FieldError>
                ) : null}

                <p className="mt-6 flex items-center gap-2 text-[0.76rem] text-mist">
                  <ShieldCheck className="size-4 text-gold" aria-hidden="true" />
                  Os dados digitados não foram armazenados nem enviados pelo site.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5">
                  <button type="button" onClick={() => goTo(2)} className="inline-flex min-h-11 items-center gap-2 text-[0.84rem] text-mist transition-colors hover:text-ivory">
                    <ArrowLeft className="size-4" aria-hidden="true" /> Editar informações
                  </button>
                  <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-2 text-[0.84rem] text-mist transition-colors hover:text-ivory">
                    <RotateCcw className="size-4" aria-hidden="true" /> Nova triagem
                  </button>
                </div>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>

        {step < 3 ? (
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => goTo((step - 1) as ConciergeStep)}
                className="inline-flex min-h-11 items-center gap-2 text-[0.86rem] text-mist transition-colors hover:text-ivory"
              >
                <ArrowLeft className="size-4" aria-hidden="true" /> Voltar
              </button>
            ) : (
              <span className="text-[0.74rem] text-mist">Leva menos de um minuto.</span>
            )}
            <Button type="submit" size="md" arrow={!preparing} disabled={preparing} aria-busy={preparing || undefined}>
              {preparing ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Preparando mensagem
                </>
              ) : step === 2 ? (
                'Gerar mensagem'
              ) : (
                'Continuar'
              )}
            </Button>
          </div>
        ) : null}
      </form>
    </div>
  )
}
