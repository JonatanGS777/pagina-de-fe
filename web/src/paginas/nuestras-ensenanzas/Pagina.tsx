import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, CloudLightning, House } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { Casa } from './Casa'
import { PRINCIPIOS } from './principios'

const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** «Nuestras enseñanzas: fundamento de roca», como la casa edificada sobre la roca. */
export function Pagina() {
  const [actual, setActual] = useState(-1)
  const [alzadas, setAlzadas] = useState(() => (sinMovimiento() ? PRINCIPIOS.length : 0))
  const [tormenta, setTormenta] = useState(false)
  const [resistio, setResistio] = useState(false)
  const piedras = useRef<(HTMLElement | null)[]>([])

  // Al leer cada principio se pone su hilada; las ya puestas no se quitan.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue
          const i = Number((e.target as HTMLElement).dataset.indice)
          setActual(i)
          setAlzadas((a) => Math.max(a, i + 1))
        }
      },
      { rootMargin: '-40% 0px -45% 0px' },
    )
    piedras.current.forEach((p) => p && observador.observe(p))
    return () => observador.disconnect()
  }, [])

  const irA = (i: number) =>
    piedras.current[i]?.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'center' })

  const soplar = () => {
    setResistio(false)
    setTormenta(true)
    window.setTimeout(
      () => {
        setTormenta(false)
        setResistio(true)
      },
      sinMovimiento() ? 400 : 4200,
    )
  }

  return (
    <>
      <EncabezadoSitio actual="/nuestras-ensenanzas/index.html" />

      <section className="portal" aria-labelledby="titulo-portal">
        <p className="portal-cita">1 Corintios 3:11</p>
        <h1 id="titulo-portal">
          Nuestras enseñanzas: <span>fundamento de roca</span>
        </h1>
        <p className="portal-lema">
          Fundamentados en la verdad inmutable de la Palabra de Dios, guiados por el Espíritu Santo.
        </p>
        <blockquote className="portal-verso">
          «Porque nadie puede poner otro fundamento que el que está puesto, el cual es Jesucristo.»
        </blockquote>
        <a href="#principios" className="portal-bajar">
          <House aria-hidden /> Edificar sobre la roca
        </a>
      </section>

      <main>
        <section className="obra" id="principios" aria-labelledby="titulo-principios">
          <div className="obra-cabecera">
            <h2 id="titulo-principios">Principios fundamentales</h2>
            <p>Cada principio es una hilada de piedra. Al leerlos, la casa se levanta sobre la roca.</p>
          </div>

          <div className="obra-cuerpo">
            <div className="andamio">
              <Casa
                titulo={`La casa sobre la roca: ${alzadas} de ${PRINCIPIOS.length} hiladas`}
                alzadas={alzadas}
                actual={actual}
                alElegir={irA}
              />
              <p className="andamio-cuenta" aria-live="polite">
                {alzadas < PRINCIPIOS.length ? `${alzadas} de ${PRINCIPIOS.length} hiladas` : 'La casa está edificada'}
              </p>
            </div>

            <ol className="principios">
              {PRINCIPIOS.map((p, i) => (
                <li
                  key={p.titulo}
                  ref={(el) => {
                    piedras.current[i] = el
                  }}
                  data-indice={i}
                  className={`principio${i === actual ? ' actual' : ''}`}
                >
                  <p className="principio-hilada">Hilada {i + 1}</p>
                  <h3>{p.titulo}</h3>
                  <p className="principio-texto">{p.texto}</p>
                  {p.versiculos.map((v) => (
                    <blockquote key={v.cita} className="principio-verso">
                      <p>«{v.texto}»</p>
                      <cite>{v.cita}</cite>
                    </blockquote>
                  ))}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="prueba" aria-labelledby="titulo-prueba">
          <div className="prueba-casa">
            <Casa titulo="La casa terminada" alzadas={PRINCIPIOS.length} tormenta={tormenta} />
          </div>
          <div className="prueba-texto">
            <h2 id="titulo-prueba">La casa que no cae</h2>
            <blockquote>
              «Descendió lluvia, y vinieron ríos, y soplaron vientos, y golpearon contra aquella casa; y no cayó, porque
              estaba fundada sobre la roca.»
              <cite>Mateo 7:25</cite>
            </blockquote>
            <button type="button" className="soplar" onClick={soplar} disabled={tormenta}>
              <CloudLightning aria-hidden /> {tormenta ? 'Golpea la tormenta...' : 'Que venga la tormenta'}
            </button>
            <p className="prueba-resultado" aria-live="polite">
              {resistio && 'La casa sigue en pie: su fundamento es la roca.'}
            </p>
          </div>
        </section>

        <section className="cierre" aria-labelledby="titulo-cierre">
          <h2 id="titulo-cierre">Edificados en Su Palabra</h2>
          <p>
            Te invitamos a explorar nuestros recursos y estudios bíblicos, siempre con un corazón humilde y dispuesto a
            recibir la enseñanza del Espíritu Santo. Nuestra oración es que el Señor use este ministerio para edificar
            Su iglesia y preparar a Su pueblo para la obra del servicio.
          </p>
          <blockquote className="doxologia">
            «Por tanto, al Rey de los siglos, inmortal, invisible, al único y sabio Dios, sea honor y gloria por los
            siglos de los siglos. Amén.»
            <cite>1 Timoteo 1:17</cite>
          </blockquote>
          <a href="/" className="volver">
            <ArrowLeft aria-hidden /> Volver al inicio
          </a>
        </section>
      </main>

      <footer className="pie">
        <p>© 2026 Ministerio "La Gloria es del Señor". Todos los derechos reservados.</p>
      </footer>
    </>
  )
}
