import { useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import { rondas, tapar, type Ronda } from './folios'

/** «El buey» → «el buey», para usarlo dentro de una frase. */
const enFrase = (nombre: string) => nombre.replace(/^(El|La|Los|Las) /, (a) => a.toLowerCase())

const CANTIDAD = 8

/** «¿Qué figura es?»: se lee lo que anuncia una figura, con su nombre tapado, y se elige cuál es. */
export function Juego() {
  const [partida, setPartida] = useState<Ronda[]>(() => rondas(CANTIDAD))
  const [paso, setPaso] = useState(0)
  const [elegida, setElegida] = useState<string | null>(null)
  const [aciertos, setAciertos] = useState(0)

  const terminado = paso >= partida.length
  const ronda = partida[paso]

  const elegir = (id: string) => {
    if (elegida) return
    setElegida(id)
    if (id === ronda.figura.id) setAciertos((a) => a + 1)
  }

  const siguiente = () => {
    setElegida(null)
    setPaso((p) => p + 1)
  }

  const otraVez = () => {
    setPartida(rondas(CANTIDAD))
    setPaso(0)
    setElegida(null)
    setAciertos(0)
  }

  return (
    <section className="juego" aria-labelledby="titulo-juego">
      <span className="intro-label">Para repasar</span>
      <h2 className="intro-title" id="titulo-juego">
        ¿Qué figura es?
      </h2>
      <div className="intro-rule" />

      {terminado ? (
        <div className="juego-final" role="status">
          <p className="juego-puntos">
            <strong>{aciertos}</strong> de {partida.length}
          </p>
          <p>
            {aciertos === partida.length
              ? 'Reconociste todas las figuras.'
              : aciertos >= partida.length / 2
                ? 'Buen repaso. Vuelve a las figuras que fallaste y juega otra vez.'
                : 'Lee las figuras de arriba y vuelve a intentarlo.'}
          </p>
          <button type="button" className="juego-boton" onClick={otraVez}>
            <RotateCcw aria-hidden /> Jugar otra vez
          </button>
        </div>
      ) : (
        <div className="juego-mesa">
          <p className="juego-paso">
            Pregunta {paso + 1} de {partida.length}, {aciertos} {aciertos === 1 ? 'acierto' : 'aciertos'}
          </p>
          <blockquote className="juego-pista">
            <p>{tapar(ronda.figura.descripcion, ronda.figura)}</p>
            {ronda.figura.versiculo && (
              <p className="juego-versiculo">«{tapar(ronda.figura.versiculo, ronda.figura)}»</p>
            )}
          </blockquote>
          <div className="juego-opciones" role="group" aria-label="Opciones">
            {ronda.opciones.map((o) => {
              const correcta = o.id === ronda.figura.id
              const estado = !elegida ? '' : correcta ? ' correcta' : o.id === elegida ? ' fallida' : ' apagada'
              return (
                <button
                  key={o.id}
                  type="button"
                  className={`juego-opcion${estado}`}
                  onClick={() => elegir(o.id)}
                  disabled={Boolean(elegida)}
                >
                  <span className="juego-icono" aria-hidden="true">
                    {o.icono}
                  </span>
                  {o.nombre}
                  {elegida && correcta && <Check aria-label="correcta" className="juego-marca" />}
                  {elegida === o.id && !correcta && <X aria-label="no es esta" className="juego-marca" />}
                </button>
              )
            })}
          </div>
          <p className="juego-respuesta" aria-live="polite">
            {elegida &&
              (elegida === ronda.figura.id
                ? `Correcto: ${ronda.figura.nombre}. ${ronda.figura.referencia}`
                : `Era ${enFrase(ronda.figura.nombre)}. ${ronda.figura.referencia}`)}
          </p>
          {elegida && (
            <button type="button" className="juego-boton" onClick={siguiente}>
              {paso + 1 < partida.length ? 'Siguiente pregunta' : 'Ver el resultado'}
            </button>
          )}
        </div>
      )}
    </section>
  )
}
