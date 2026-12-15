import { useId, useState } from 'react'
import { CORDEROS_POR_DIA, corderos } from './sacrificios'

const MAXIMO = 1500
const PUNTOS = 600

const numero = (n: number) => new Intl.NumberFormat('es').format(n)

/**
 * «Una vez para siempre» (Hebreos 10:11-14): el sacrificio continuo, dos corderos al día,
 * frente a la única ofrenda de Cristo. La regla suma los corderos de los años elegidos.
 */
export function UnaVez() {
  const [anios, setAnios] = useState(1)
  const id = useId()
  const total = corderos(anios)
  const porPunto = Math.max(1, Math.ceil(corderos(MAXIMO) / PUNTOS))
  const encendidos = Math.min(PUNTOS, Math.ceil(total / porPunto))

  return (
    <section className="block una-vez" id="una-vez" aria-labelledby="titulo-una-vez">
      <div className="section-header">
        <h2 className="section-title" id="titulo-una-vez">
          Una vez para siempre
        </h2>
        <div className="section-rule" />
        <p className="section-subtitle">
          Cada día se ofrecían {CORDEROS_POR_DIA} corderos en el holocausto continuo (Números 28:3-4). Mueve la regla y
          mira cuántos se sumaban con los años.
        </p>
      </div>

      <div className="una-vez-mesa">
        <div className="repeticion">
          <label htmlFor={id} className="regla-anios">
            {anios === 1 ? 'Un año' : `${numero(anios)} años`} de sacrificio continuo
          </label>
          <input
            id={id}
            type="range"
            min={1}
            max={MAXIMO}
            value={anios}
            onChange={(e) => setAnios(Number(e.target.value))}
            aria-valuetext={`${numero(anios)} años: ${numero(total)} corderos`}
          />
          <div className="atajos">
            <button type="button" onClick={() => setAnios(1)} aria-pressed={anios === 1}>
              Un año
            </button>
            <button type="button" onClick={() => setAnios(40)} aria-pressed={anios === 40}>
              Una vida de ministerio, 40 años
            </button>
            <button type="button" onClick={() => setAnios(MAXIMO)} aria-pressed={anios === MAXIMO}>
              Del éxodo al año 70, unos 1500 años
            </button>
          </div>
          <p className="total-corderos" aria-live="polite">
            <strong>{numero(total)}</strong> corderos
          </p>
          <div className="rebano" aria-hidden="true">
            {Array.from({ length: PUNTOS }, (_, i) => (
              <span key={i} className={i < encendidos ? 'ofrecido' : undefined} />
            ))}
          </div>
          <p className="nota-rebano">
            Cada punto representa {numero(porPunto)} corderos. Es una cuenta aproximada: no descuenta interrupciones
            como el exilio.
          </p>
          <blockquote>
            «Todo sacerdote está día tras día ministrando y ofreciendo muchas veces los mismos sacrificios, que nunca
            pueden quitar los pecados.» <cite>Hebreos 10:11</cite>
          </blockquote>
        </div>

        <div className="unica">
          <div className="unica-cordero" aria-hidden="true">
            <span />
          </div>
          <p className="total-corderos">
            <strong>1</strong> ofrenda
          </p>
          <blockquote>
            «Pero Cristo, habiendo ofrecido una vez para siempre un solo sacrificio por los pecados, se ha sentado a la
            diestra de Dios.» <cite>Hebreos 10:12</cite>
          </blockquote>
          <p>
            «Porque con una sola ofrenda hizo perfectos para siempre a los santificados.» <cite>Hebreos 10:14</cite>
          </p>
        </div>
      </div>
    </section>
  )
}
