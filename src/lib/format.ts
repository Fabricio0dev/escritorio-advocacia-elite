import type { Article, FirmData } from '../config/types.ts'
import { isFilled } from '../config/firmData.ts'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

const shortDateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

/** "2026-11-18" → "18 de novembro de 2026" */
export const formatDate = (iso: string) => dateFormatter.format(new Date(`${iso}T12:00:00Z`))

/** "2026-11-18" → "18 de nov. de 2026" */
export const formatShortDate = (iso: string) => shortDateFormatter.format(new Date(`${iso}T12:00:00Z`))

/** Tempo estimado de leitura, calculado a partir do texto real do artigo (≈ 200 palavras/min). */
export function readingTime(article: Article): number {
  const text = article.body
    .map((block) => (block.type === 'list' ? block.items.join(' ') : block.text))
    .join(' ')
  const words = text.trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

/** Máscara de telefone brasileiro: (11) 91234-5678 ou (11) 1234-5678. */
export function formatPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length === 0) return ''
  if (digits.length <= 2) return `(${digits}`
  const ddd = digits.slice(0, 2)
  const rest = digits.slice(2)
  if (rest.length <= 4) return `(${ddd}) ${rest}`
  if (digits.length <= 10) return `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`
  return `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5)}`
}

/** Endereço formatado em linhas — retorna lista vazia se nada estiver configurado. */
export function addressLines(address: FirmData['contact']['address']): string[] {
  const line1 = [address.street, address.complement].filter(isFilled).join(', ')
  const line2 = [address.district, [address.city, address.state].filter(isFilled).join(' — ')]
    .filter(isFilled)
    .join(', ')
  const line3 = isFilled(address.zip) ? `CEP ${address.zip}` : ''
  return [line1, line2, line3].filter(isFilled)
}

/** Link `tel:` a partir de um telefone formatado livremente (adiciona +55 a números nacionais). */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  return `tel:+${digits.length <= 11 ? `55${digits}` : digits}`
}
