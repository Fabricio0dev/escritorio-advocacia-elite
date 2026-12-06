import { firmData } from '../config/firmData.ts'

export type ConciergeStep = 0 | 1 | 2 | 3

export interface ConciergeForm {
  area: string
  profile: string
  urgency: string
  name: string
  phone: string
  email: string
  contactTime: string
  consent: boolean
}

export type ConciergeErrors = Partial<Record<keyof ConciergeForm, string>>

export const UNDEFINED_AREA_ID = 'indefinida'

export const AREA_OPTIONS = [
  ...firmData.practiceAreas.map((area) => ({ id: area.id, label: area.title, meta: area.index })),
  { id: UNDEFINED_AREA_ID, label: 'Ainda não sei identificar a área', meta: '—' },
]

export const STEP_LABELS = ['Área', 'Perfil', 'Contato'] as const

export const emptyForm = (area = ''): ConciergeForm => ({
  area,
  profile: '',
  urgency: '',
  name: '',
  phone: '',
  email: '',
  contactTime: '',
  consent: false,
})

const NAME_PATTERN = /^[\p{L}][\p{L}\s'’.-]*$/u
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Validação por etapa — retorna somente os erros da etapa informada. */
export function validateStep(step: ConciergeStep, form: ConciergeForm): ConciergeErrors {
  const errors: ConciergeErrors = {}

  if (step === 0 && !form.area) errors.area = 'Selecione a área de interesse para continuar.'

  if (step === 1) {
    if (!form.profile) errors.profile = 'Indique como deseja ser atendido(a).'
    if (!form.urgency) errors.urgency = 'Selecione uma categoria de urgência.'
  }

  if (step === 2) {
    const name = form.name.trim()
    if (name.length < 3) errors.name = 'Informe seu nome (mínimo de 3 letras).'
    else if (!NAME_PATTERN.test(name)) errors.name = 'Use apenas letras, espaços e acentos no nome.'

    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 11 || digits.startsWith('0')) {
      errors.phone = 'Informe um telefone válido, com DDD.'
    } else if (digits.length === 11 && digits[2] !== '9') {
      errors.phone = 'Celulares com 11 dígitos começam com 9 após o DDD.'
    }

    const email = form.email.trim()
    if (email && !EMAIL_PATTERN.test(email)) errors.email = 'Verifique o formato do e-mail.'

    if (!form.contactTime) errors.contactTime = 'Selecione o melhor horário para contato.'
    if (!form.consent) errors.consent = 'Confirme a ciência sobre a natureza da triagem para continuar.'
  }

  return errors
}

const labelOf = (options: { id: string; label: string }[], id: string) =>
  options.find((option) => option.id === id)?.label ?? ''

export function summarize(form: ConciergeForm) {
  return {
    area: labelOf(AREA_OPTIONS, form.area),
    profile: labelOf(firmData.concierge.profiles, form.profile),
    urgency: labelOf(firmData.concierge.urgencies, form.urgency),
    name: form.name.trim().replace(/\s+/g, ' '),
    phone: form.phone,
    email: form.email.trim(),
    contactTime: labelOf(firmData.concierge.contactTimes, form.contactTime),
  }
}
