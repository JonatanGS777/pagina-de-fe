import { useEffect, useRef, useState } from 'react'
import { RIO } from './datos'

// Cauce que serpentea de arriba abajo; el agua lo llena al bajar por la página.
const CAUCE = 'M50,0 C82,60 18,120 50,180 S82,300 50,360 S18,480 50,540 S82,660 50,720 S18,840 50,900 S82,960 50,1000'

/** «Historia de la revelación bíblica»: el río avanza con la lectura y enciende cada momento. */
export function Rio() {
  const seccion = useRef<HTMLElement>(null)
  const [avance, setAvance] = useState(0)

  useEffect(() => {
    const el = seccion.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAvance(1)
      return
    }
    let cuadro = 0
    const medir = () => {
      cuadro = 0
      const r = el.getBoundingClientRect()
      // El agua llega a la altura del 60 % de la pantalla.
      const p = (window.innerHeight * 0.6 - r.top) / r.height
      setAvance(Math.max(0, Math.min(1, p)))
    }
    const alBajar = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', alBajar, { passive: true })
    window.addEventListener('resize', alBajar)
    return () => {
      cancelAnimationFrame(cuadro)
      window.removeEventListener('scroll', alBajar)
      window.removeEventListener('resize', alBajar)
    }
  }, [])

  return (
    <section ref={seccion} className="rio" aria-labelledby="titulo-rio">
      <div className="container">
        <header className="rio-cabecera">
          <p className="rio-lema">El curso del río</p>
          <h2 id="titulo-rio">Historia de la revelación bíblica</h2>
          <p>Un recorrido por los momentos clave en la revelación progresiva de Dios, de Génesis a Apocalipsis.</p>
        </header>

        <div className="cauce">
          <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="cauce-dibujo" aria-hidden="true">
            <defs>
              <linearGradient id="agua" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--piedra-lt)" />
                <stop offset="0.58" stopColor="var(--confluencia)" />
                <stop offset="1" stopColor="var(--cielo-lt)" />
              </linearGradient>
            </defs>
            <path d={CAUCE} className="cauce-seco" vectorEffect="non-scaling-stroke" />
            <path
              d={CAUCE}
              pathLength={1}
              className="cauce-agua"
              vectorEffect="non-scaling-stroke"
              style={{ strokeDashoffset: 1 - avance }}
            />
          </svg>

          <ol className="momentos">
            {RIO.map((m, i) => {
              const alcanzado = avance >= (i + 0.35) / RIO.length
              return (
                <li
                  key={m.titulo}
                  className={`momento momento-${m.testamento}${i % 2 ? ' derecha' : ''}${alcanzado ? ' alcanzado' : ''}`}
                >
                  <span className="momento-nodo" aria-hidden="true" />
                  <div className="momento-texto">
                    <p className="momento-fecha">{m.fecha}</p>
                    <h3>{m.titulo}</h3>
                    <p>{m.descripcion}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
