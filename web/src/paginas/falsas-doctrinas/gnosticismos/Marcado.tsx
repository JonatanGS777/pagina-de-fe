import { createContext, useContext, type KeyboardEvent } from 'react'
import { coincidencias, trozos } from './texto'

interface Contexto {
  consulta: string
  libro: string | null
  abrirTermino: (clave: string, boton: HTMLElement) => void
}

export const LecturaContexto = createContext<Contexto>({
  consulta: '',
  libro: null,
  abrirTermino: () => {},
})

/** Pinta un trozo de texto con las coincidencias de la búsqueda resaltadas. */
function Resaltado({ texto }: { texto: string }) {
  const { consulta, libro } = useContext(LecturaContexto)
  const tramos = libro ? [] : coincidencias(texto, consulta)
  if (!tramos.length) return <>{texto}</>
  const partes: React.ReactNode[] = []
  let desde = 0
  tramos.forEach(([a, b], i) => {
    if (a > desde) partes.push(texto.slice(desde, a))
    partes.push(
      <mark key={i} className="hallazgo">
        {texto.slice(a, b)}
      </mark>,
    )
    desde = b
  })
  if (desde < texto.length) partes.push(texto.slice(desde))
  return <>{partes}</>
}

/** Texto con marcas: citas bíblicas, términos del glosario, cursivas y negritas. */
export function Texto({ texto }: { texto: string }) {
  const { libro, abrirTermino } = useContext(LecturaContexto)
  return (
    <>
      {trozos(texto).map((t, i) => {
        if (t.tipo === 'cita') {
          if (libro && t.libro === libro) {
            return (
              <mark key={i} className="hallazgo cita" title={t.libro}>
                {t.vista}
              </mark>
            )
          }
          return (
            <span key={i} className="cita" title={t.libro}>
              <Resaltado texto={t.vista} />
            </span>
          )
        }
        if (t.tipo === 'termino') {
          return (
            <button
              key={i}
              type="button"
              className="termino"
              aria-haspopup="dialog"
              onClick={(e) => abrirTermino(t.clave, e.currentTarget)}
            >
              <Resaltado texto={t.vista} />
            </button>
          )
        }
        if (t.estilo === 'cursiva')
          return (
            <em key={i}>
              <Resaltado texto={t.texto} />
            </em>
          )
        if (t.estilo === 'negrita')
          return (
            <strong key={i}>
              <Resaltado texto={t.texto} />
            </strong>
          )
        return <Resaltado key={i} texto={t.texto} />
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
  const lista = e.currentTarget.closest('[role="tablist"]')
  lista?.querySelectorAll<HTMLElement>('[role="tab"]')[destino]?.focus()
}
