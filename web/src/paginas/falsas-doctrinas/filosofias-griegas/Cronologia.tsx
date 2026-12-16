import { useRef, useState } from 'react'
import { CRONOLOGIA, enEscala, etiquetaAnio } from './datos'
import { Texto } from './Marcado'

const MARCAS_ESCALA = [-300, -200, -100, 1, 100, 200, 300, 400]

/**
 * Los seis momentos sobre una escala de años real (se ve cuánto los separa)
 * y debajo sus fichas. Elegir un momento en la escala lleva a su ficha y la resalta.
 */
export function Cronologia() {
  const [elegido, setElegido] = useState<number | null>(null)
  const fichas = useRef<(HTMLLIElement | null)[]>([])

  const ir = (i: number) => {
    setElegido(i)
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    fichas.current[i]?.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'center' })
  }

  return (
    <div className="cronologia">
      <div className="escala" aria-label="Escala de años, del 300 a. C. al 450 d. C.">
        <div className="escala-linea" aria-hidden="true">
          {MARCAS_ESCALA.map((a) => (
            <span key={a} className="escala-marca" style={{ left: `${enEscala(a) * 100}%` }}>
              {etiquetaAnio(a)}
            </span>
          ))}
        </div>
        <ol className="escala-hitos">
          {CRONOLOGIA.map((h, i) => {
            const izquierda = enEscala(h.desde) * 100
            const ancho = Math.max((enEscala(h.hasta) - enEscala(h.desde)) * 100, 0)
            return (
              <li
                key={h.titulo}
                className={`fila-${i % 3}`}
                style={{ left: `${izquierda}%`, width: ancho ? `${ancho}%` : undefined }}
              >
                <button
                  type="button"
                  className={`hito-punto${ancho ? ' tramo' : ''}${elegido === i ? ' elegido' : ''}`}
                  aria-label={`${h.titulo}, ${h.fecha}`}
                  aria-pressed={elegido === i}
                  onClick={() => ir(i)}
                >
                  <span aria-hidden="true">{i + 1}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      <ol className="fichas">
        {CRONOLOGIA.map((h, i) => (
          <li
            key={h.titulo}
            ref={(el) => {
              fichas.current[i] = el
            }}
            className={`ficha${elegido === i ? ' elegida' : ''}`}
            tabIndex={-1}
          >
            <span className="ficha-numero" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <p className="ficha-fecha">{h.fecha}</p>
              <h3>{h.titulo}</h3>
              <p>
                <Texto texto={h.texto} />
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
