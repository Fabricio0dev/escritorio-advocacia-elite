import { useEffect, useState } from 'react'

/**
 * Identifica a seção visível no centro da viewport para destacar o link ativo da navegação.
 * Retorna `null` quando nenhuma das seções observadas ocupa essa faixa (ex.: na Hero ou no rodapé).
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join('|')

  useEffect(() => {
    const order = key.split('|')
    const elements = order
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    if (elements.length === 0) return

    const intersecting = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) intersecting.add(entry.target.id)
          else intersecting.delete(entry.target.id)
        })
        setActive(order.find((id) => intersecting.has(id)) ?? null)
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [key])

  return active
}
