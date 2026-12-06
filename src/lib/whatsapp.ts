import { firmData } from '../config/firmData.ts'

/**
 * Integração com WhatsApp via link `https://wa.me/NUMERO?text=MENSAGEM`.
 * Nenhum dado é enviado pelo site: o link apenas abre o WhatsApp com a mensagem
 * pronta, e o envio depende da confirmação do próprio visitante no aplicativo.
 */

/** Número normalizado (somente dígitos) ou `null` se não configurado/ inválido. */
export function getWhatsAppNumber(): string | null {
  const digits = firmData.contact.whatsapp.replace(/\D/g, '')
  // DDI + DDD + número: entre 12 e 15 dígitos (padrão E.164 sem "+").
  return digits.length >= 12 && digits.length <= 15 ? digits : null
}

export const isWhatsAppConfigured = () => getWhatsAppNumber() !== null

/** Gera o link do WhatsApp ou `null` quando o número não está configurado — nunca um link inválido. */
export function buildWhatsAppUrl(message: string): string | null {
  const number = getWhatsAppNumber()
  if (!number) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export interface ConciergeSummary {
  area: string
  profile: string
  urgency: string
  name: string
  phone: string
  email: string
  contactTime: string
}

/** Mensagem estruturada e profissional para o primeiro contato. */
export function buildConciergeMessage(data: ConciergeSummary): string {
  const lines = [
    `Olá, equipe ${firmData.name}.`,
    'Gostaria de solicitar um primeiro contato.',
    '',
    `• Área de interesse: ${data.area}`,
    `• Perfil: ${data.profile}`,
    `• Urgência: ${data.urgency}`,
    `• Nome: ${data.name}`,
    `• Telefone: ${data.phone}`,
  ]
  if (data.email) lines.push(`• E-mail: ${data.email}`)
  lines.push(`• Melhor horário para contato: ${data.contactTime}`)
  lines.push(
    '',
    'Mensagem gerada pela triagem inicial do site. Estou ciente de que este contato não configura contratação e não substitui uma consulta jurídica.',
  )
  return lines.join('\n')
}

export const GENERIC_CONTACT_MESSAGE = `Olá, equipe ${firmData.name}. Gostaria de receber orientações sobre um primeiro contato com o escritório.`
