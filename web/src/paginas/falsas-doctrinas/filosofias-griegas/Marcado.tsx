import { useId, useState, type KeyboardEvent } from 'react'
import { NOTAS, trozos } from './datos'

/** Un término con nota: al tocarlo, la nota aparece a continuación en el mismo párrafo. */
function TerminoConNota({ clave, texto }: { clave: string; texto: string }) {
  const [abierta, setAbierta] = useState(false)
  const id = useId()
  return (
    <>
      <button
        type="button"
        className="termino"
        aria-expanded={abierta}
        aria-controls={id}
        onClick={() => setAbierta((a) => !a)}
      >
        {texto}
      </button>
      <span id={id} className="nota" hidden={!abierta}>
        {NOTAS[clave]}
      </span>
    </>
  )
}

/** Texto con palabras griegas, cursivas y términos con nota. */
export function Texto({ texto }: { texto: string }) {
  return (
    <>
      {trozos(texto).map((t, i) => {
        if (t.tipo === 'nota') return <TerminoConNota key={i} clave={t.clave} texto={t.texto} />
        if (t.tipo === 'griego')
          return (
            <i key={i} className="griego" lang="grc-Latn">
              {t.texto}
            </i>
          )
        if (t.tipo === 'cursiva') return <em key={i}>{t.texto}</em>
        return t.texto
      })}
    </>
  )
}

/** Flechas, Inicio y Fin para moverse entre pestañas. */
export function teclasPestanas(e: KeyboardEvent<HTMLElement>, actual: number, total: number, ir: (i: number) => void) {
  const destino =
    e.key === 'ArrowRight' || e.key === 'ArrowDown'
      ? (actual + 1) % total
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
        ? (actual - 1 + total) % total
        : e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? total - 1
            : null
  if (destino === null) return
  e.preventDefault()
  ir(destino)
  e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]')[destino]?.focus()
}
