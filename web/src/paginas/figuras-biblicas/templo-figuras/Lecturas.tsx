import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { Plano } from './Plano'
import { LECTURAS } from './datos'

interface Props {
  unidad: 'codos' | 'metros'
}

/**
 * «Del edificio a la presencia de Dios»: seis lecturas del Nuevo Testamento.
 * Al leer cada una, el plano de al lado muestra de qué parte del templo habla,
 * hasta la ciudad sin santuario, donde el plano se vuelve luz.
 */
export function Lecturas({ unidad }: Props) {
  const [activa, setActiva] = useState(0)
  const tarjetas = useRef<(HTMLElement | null)[]>([])

  // En pantallas anchas, la lectura activa es la que pasa por el centro al bajar.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActiva(Number((e.target as HTMLElement).dataset.indice))
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    tarjetas.current.forEach((t) => t && observador.observe(t))
    return () => observador.disconnect()
  }, [])

  return (
    <section className="symbolism-block grid-bg" id="symbolism" aria-labelledby="titulo-lecturas">
      <div className="symbolism-inner">
        <span className="section-index">Lectura canónica</span>
        <h2 className="section-title" id="titulo-lecturas">
          Del edificio a la presencia de Dios
        </h2>
        <div className="section-rule" />
        <p className="symbolism-lead">
          El Nuevo Testamento desarrolla el tema del templo mediante conexiones explícitas. Estas relaciones ofrecen una
          lectura cristológica sólida sin convertir cada material, medida o adorno en un símbolo independiente.
        </p>

        <div className="lecturas">
          <div className="lecturas-plano">
            <Plano titulo={`Plano: ${LECTURAS[activa].tema}`} enfoque={LECTURAS[activa].enfoque} unidad={unidad} />
            <p className="lecturas-pie" aria-live="polite">
              {LECTURAS[activa].tema}: {LECTURAS[activa].titulo}
            </p>
          </div>
          <ol className="lecturas-lista">
            {LECTURAS.map((l, i) => (
              <li
                key={l.titulo}
                ref={(el) => {
                  tarjetas.current[i] = el
                }}
                data-indice={i}
                className={`typology-card${i === activa ? ' activa' : ''}`}
              >
                <button
                  type="button"
                  className="lectura-boton"
                  onClick={() => setActiva(i)}
                  aria-pressed={i === activa}
                >
                  <span>{l.tema}</span>
                  <h3>{l.titulo}</h3>
                </button>
                <p>{l.texto}</p>
                <p className="scripture-ref">{l.referencia}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="method-note">
          <strong>Criterio de interpretación:</strong> se priorizan las relaciones que la propia Escritura establece.
          Otras aplicaciones pueden ser útiles para la enseñanza, pero deben identificarse como analogías devocionales y
          no como significados ocultos obligatorios.
        </p>
        <a href="/page/Figuras Bíblicas/temple-3d.html" className="btn btn-primary">
          <Play aria-hidden className="ic" /> Explorar en 3D
        </a>
      </div>
    </section>
  )
}
