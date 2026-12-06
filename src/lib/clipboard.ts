/**
 * Copia texto para a área de transferência.
 * Usa a Clipboard API em contexto seguro (HTTPS) e, se ela não estiver disponível ou for
 * bloqueada pelo navegador, recorre a uma seleção temporária com `execCommand('copy')`.
 * Retorna `true` apenas quando a cópia foi confirmada.
 */
export async function copyText(text: string): Promise<boolean> {
  if (window.isSecureContext && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Segue para a alternativa abaixo.
    }
  }
  return copyWithSelection(text)
}

function copyWithSelection(text: string): boolean {
  const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
  // O campo temporário fica junto do elemento acionado para continuar dentro de um modal aberto.
  const host = previous?.parentElement ?? document.body
  const field = document.createElement('textarea')
  field.value = text
  field.setAttribute('readonly', '')
  field.setAttribute('aria-hidden', 'true')
  field.tabIndex = -1
  Object.assign(field.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '1px',
    height: '1px',
    opacity: '0',
    pointerEvents: 'none',
  })
  host.appendChild(field)
  field.focus({ preventScroll: true })
  field.select()

  const copied = runCopyCommand()
  field.remove()
  previous?.focus({ preventScroll: true })
  return copied
}

function runCopyCommand(): boolean {
  try {
    return document.execCommand('copy')
  } catch {
    return false
  }
}

/** Seleciona todo o conteúdo de um elemento, facilitando a cópia manual. */
export function selectContents(element: HTMLElement | null) {
  const selection = window.getSelection()
  if (!element || !selection) return
  const range = document.createRange()
  range.selectNodeContents(element)
  selection.removeAllRanges()
  selection.addRange(range)
}
