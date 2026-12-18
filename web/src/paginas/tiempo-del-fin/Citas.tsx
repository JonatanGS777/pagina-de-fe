import { Fragment, useId, useState, type ReactNode } from 'react'
import { partirEnCitas, type Pasaje } from './rvr1960'

/** Las negritas de las páginas viejas vienen entre ** **. */
export function conNegritas(texto: string): ReactNode {
  return texto
    .split('**')
    .map((p, i) => (i % 2 === 1 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>))
}

/** Un pasaje de Reina-Valera 1960 con sus números de versículo. */
export function Versos({ id, pasaje }: { id?: string; pasaje: Pasaje }) {
  return (
    <blockquote id={id} className="versos">
      <p>
        {pasaje.versos.map((v) => (
          <Fragment key={v.n}>
            <sup>{v.n}</sup> {v.texto}{' '}
          </Fragment>
        ))}
      </p>
      <p className="versos-cita">{pasaje.cita}, Reina-Valera 1960</p>
    </blockquote>
  )
}

type PropsLectura = { texto: string; como?: 'p' | 'span' | 'div'; className?: string }

/**
 * Crea el componente que muestra un texto con sus citas convertidas en botones; cada versículo abierto aparece
 * debajo del texto. Cada página le da su propia lista de versículos.
 */
export function crearLectura(versiculos: Record<string, Pasaje>) {
  const claves = Object.keys(versiculos)
  return function Lectura({ texto, como: Como = 'p', className }: PropsLectura) {
    const id = useId()
    const [abiertas, setAbiertas] = useState<string[]>([])
    const trozos = partirEnCitas(texto, claves)
    const alternar = (c: string) => setAbiertas((a) => (a.includes(c) ? a.filter((x) => x !== c) : [...a, c]))
    return (
      <>
        <Como className={className}>
          {trozos.map((t, i) =>
            t.tipo === 'texto' ? (
              <Fragment key={i}>{conNegritas(t.valor)}</Fragment>
            ) : (
              <button
                key={i}
                type="button"
                className="cita-tocable"
                aria-expanded={abiertas.includes(t.valor)}
                aria-controls={`${id}-${i}`}
                onClick={() => alternar(t.valor)}
              >
                {t.valor}
              </button>
            ),
          )}
        </Como>
        {trozos.map((t, i) =>
          t.tipo === 'cita' && abiertas.includes(t.valor) ? (
            <Versos key={i} id={`${id}-${i}`} pasaje={versiculos[t.valor]} />
          ) : null,
        )}
      </>
    )
  }
}
