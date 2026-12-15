import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Box, ChevronLeft, ChevronRight, Footprints, Pause } from 'lucide-react'
import { Plano } from './Plano'
import { ELEMENTOS, type IdElemento } from './datos'

const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function desdeAncla(): number {
  const m = /^#elemento-(.+)$/.exec(location.hash)
  const i = m ? ELEMENTOS.findIndex((e) => e.id === m[1]) : -1
  return i >= 0 ? i : 0
}

interface Props {
  unidad: 'codos' | 'metros'
  alCambiarUnidad: (u: 'codos' | 'metros') => void
}

/** «Estructura y componentes» como un plano que se recorre, del atrio al lugar santísimo. */
export function Recorrido({ unidad, alCambiarUnidad }: Props) {
  const [paso, setPaso] = useState(desdeAncla)
  const [caminando, setCaminando] = useState(false)
  const seccion = useRef<HTMLElement>(null)
  const lienzo = useRef<HTMLDivElement>(null)
  const actual = ELEMENTOS[paso]

  const ir = (i: number) => {
    const siguiente = Math.max(0, Math.min(ELEMENTOS.length - 1, i))
    setPaso(siguiente)
    history.replaceState(null, '', `#elemento-${ELEMENTOS[siguiente].id}`)
  }

  // El recorrido solo avanza cada siete segundos y se detiene en el lugar santísimo.
  useEffect(() => {
    if (!caminando) return
    if (paso >= ELEMENTOS.length - 1) {
      setCaminando(false)
      return
    }
    const reloj = window.setTimeout(() => ir(paso + 1), 7000)
    return () => window.clearTimeout(reloj)
  }, [caminando, paso])

  useEffect(() => {
    if (/^#elemento-/.test(location.hash))
      seccion.current?.scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth' })
  }, [])

  // En el celular el plano se desliza de lado: lo mantiene centrado en el caminante.
  useEffect(() => {
    const el = lienzo.current
    if (!el || el.scrollWidth <= el.clientWidth) return
    const x = (actual.punto[0] / 680) * el.scrollWidth
    el.scrollTo({ left: x - el.clientWidth / 2, behavior: sinMovimiento() ? 'auto' : 'smooth' })
  }, [actual])

  const alTeclear = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') ir(paso + 1)
    else if (e.key === 'ArrowLeft') ir(paso - 1)
    else return
    e.preventDefault()
  }

  return (
    <section ref={seccion} className="block recorrido" id="structure" aria-labelledby="titulo-recorrido">
      <div className="section-header">
        <span className="section-index">Ficha técnica</span>
        <h2 className="section-title" id="titulo-recorrido">
          Estructura y componentes
        </h2>
        <div className="section-rule" />
        <p className="section-subtitle">
          Nueve elementos del conjunto, descritos primero a partir del texto bíblico y después mediante conexiones
          canónicas presentadas con prudencia. Toca una parte del plano, o recórrelo del atrio al lugar santísimo.
        </p>
      </div>

      <div className="mesa-plano" onKeyDown={alTeclear}>
        <div className="plano-marco">
          <div className="plano-barra">
            <div className="unidades" role="group" aria-label="Unidades del plano">
              <button type="button" aria-pressed={unidad === 'codos'} onClick={() => alCambiarUnidad('codos')}>
                Codos
              </button>
              <button type="button" aria-pressed={unidad === 'metros'} onClick={() => alCambiarUnidad('metros')}>
                Metros
              </button>
            </div>
            <button
              type="button"
              className="caminar"
              onClick={() => {
                if (!caminando && paso >= ELEMENTOS.length - 1) ir(0)
                setCaminando((c) => !c)
              }}
              disabled={sinMovimiento() && !caminando}
            >
              {caminando ? <Pause aria-hidden /> : <Footprints aria-hidden />}
              {caminando ? 'Detener el recorrido' : 'Recorrer hasta el lugar santísimo'}
            </button>
          </div>
          <div className="plano-lienzo" ref={lienzo}>
            <Plano
              titulo="Plano del templo de Salomón"
              elegido={actual.id}
              alElegir={(id: IdElemento) => {
                setCaminando(false)
                ir(ELEMENTOS.findIndex((e) => e.id === id))
              }}
              unidad={unidad}
              caminante
            />
          </div>
        </div>

        <article className="ficha" aria-live="polite" key={actual.id}>
          <figure className="plate ficha-lamina">
            <img src={actual.imagen} alt={actual.alt} />
            <figcaption className="plate-cap">
              <span>
                Paso {paso + 1} de {ELEMENTOS.length}
              </span>
              <span>{actual.lamina}</span>
            </figcaption>
          </figure>
          <h3 className="component-title">{actual.titulo}</h3>
          <p className="component-ref">{actual.referencia}</p>
          <div className="component-desc">
            <h4>Descripción</h4>
            <p>{actual.descripcion}</p>
          </div>
          <div className="component-sym">
            <h4>Lectura canónica</h4>
            <p>{actual.lectura}</p>
          </div>
          <div className="ficha-mandos">
            <button type="button" onClick={() => ir(paso - 1)} disabled={paso === 0} aria-label="Paso anterior">
              <ChevronLeft aria-hidden />
            </button>
            <a href={actual.enlace3d} className="component-3d-link">
              <Box aria-hidden /> Ver en 3D
            </a>
            <button
              type="button"
              onClick={() => ir(paso + 1)}
              disabled={paso === ELEMENTOS.length - 1}
              aria-label="Paso siguiente"
            >
              <ChevronRight aria-hidden />
            </button>
          </div>
        </article>
        <ol className="pasos-recorrido" aria-label="Pasos del recorrido">
          {ELEMENTOS.map((e, i) => (
            <li key={e.id}>
              <button
                type="button"
                aria-current={i === paso ? 'step' : undefined}
                className={i < paso ? 'pasado' : undefined}
                onClick={() => {
                  setCaminando(false)
                  ir(i)
                }}
              >
                <img src={e.imagen} alt="" loading="lazy" />
                <span>
                  {i + 1}. {e.titulo}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
