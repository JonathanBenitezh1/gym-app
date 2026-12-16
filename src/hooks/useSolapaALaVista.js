import { useEffect, useRef } from 'react'

/**
 * Deja a la vista la solapa elegida en una fila que se desliza.
 *
 * En el celular el panel tiene 14 solapas y entran tres: al llegar a Cuotas o
 * a Mensajes desde el tablero o desde un aviso, la marcada quedaba afuera de
 * la pantalla y la fila parecía no tener ninguna (auditoría del 16/12/2026).
 *
 * Mueve solo la fila, nunca la página. La solapa elegida se reconoce por
 * `aria-current`. Se usa con el ref que devuelve: <div ref={fila}>.
 */
export function useSolapaALaVista(elegida) {
  const fila = useRef(null)
  const primera = useRef(true)

  useEffect(() => {
    const caja = fila.current
    const solapa = caja?.querySelector('[aria-current]')
    if (!solapa) return
    const c = caja.getBoundingClientRect()
    const s = solapa.getBoundingClientRect()
    // Centrada: se ve que hay más a los dos lados.
    const left = caja.scrollLeft + (s.left - c.left) - (c.width - s.width) / 2
    // Al abrir la pantalla ya aparece en su lugar, sin moverse.
    const quieto = primera.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    primera.current = false
    caja.scrollTo({ left, behavior: quieto ? 'auto' : 'smooth' })
  }, [elegida])

  return fila
}
