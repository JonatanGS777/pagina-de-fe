import { useEffect, useRef, useState } from 'react'
import { Sparkles, Sun, X } from 'lucide-react'
import { CATEGORIAS, FIGURAS, type Categoria, type Figura } from './figuras'
import { capital, guardarDescubiertas, leerDescubiertas } from './folios'

/**
 * «Sombra de los bienes venideros» (Hebreos 10:1): cada figura empieza en sombra, con su
 * letra capital iluminada; al tocarla se abre a la luz con lo que anuncia de Cristo.
 */
export function Galeria() {
  const [categoria, setCategoria] = useState<Categoria | 'todas'>('todas')
  const [abierta, setAbierta] = useState<string | null>(null)
  const [descubiertas, setDescubiertas] = useState<Set<string>>(leerDescubiertas)
  const [todasALaLuz, setTodasALaLuz] = useState(false)
  const folios = useRef(new Map<string, HTMLElement>())

  const lista = categoria === 'todas' ? FIGURAS : FIGURAS.filter((f) => f.categoria === categoria)
  const epigrafe = CATEGORIAS.find((c) => c.id === categoria)?.epigrafe

  const abrir = (f: Figura) => {
    const cerrar = abierta === f.id
    setAbierta(cerrar ? null : f.id)
    if (!cerrar && !descubiertas.has(f.id)) {
      const n = new Set(descubiertas).add(f.id)
      setDescubiertas(n)
      guardarDescubiertas(n)
    }
  }

  // Al abrir un folio, se trae a la vista entero.
  useEffect(() => {
    if (!abierta) return
    const el = folios.current.get(abierta)
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => el?.scrollIntoView({ block: 'nearest', behavior: suave ? 'smooth' : 'auto' }), 60)
  }, [abierta])

  return (
    <section className="galeria" aria-labelledby="titulo-galeria">
      <h2 id="titulo-galeria" className="solo-lector">
        Las figuras
      </h2>

      <div className="galeria-mandos">
        <div className="galeria-filtros" role="group" aria-label="Clase de figura">
          {[{ id: 'todas' as const, nombre: 'Todas' }, ...CATEGORIAS].map((c) => (
            <button
              key={c.id}
              type="button"
              className="folio-tab"
              aria-pressed={categoria === c.id}
              onClick={() => {
                setCategoria(c.id)
                setAbierta(null)
              }}
            >
              {c.nombre}
              <span>{c.id === 'todas' ? FIGURAS.length : FIGURAS.filter((f) => f.categoria === c.id).length}</span>
            </button>
          ))}
        </div>
        <div className="galeria-avance">
          <p>
            <Sparkles aria-hidden /> Has traído a la luz <strong>{descubiertas.size}</strong> de {FIGURAS.length}
          </p>
          <button
            type="button"
            className="boton-luz"
            aria-pressed={todasALaLuz}
            onClick={() => setTodasALaLuz((t) => !t)}
          >
            <Sun aria-hidden /> {todasALaLuz ? 'Volver a la sombra' : 'Todas a la luz'}
          </button>
        </div>
      </div>

      {epigrafe && <p className="panel-intro galeria-epigrafe">{epigrafe}</p>}

      <ol className="mosaico">
        {lista.map((f) => {
          const abierto = abierta === f.id || todasALaLuz
          return (
            <li
              key={f.id}
              ref={(el) => {
                if (el) folios.current.set(f.id, el)
              }}
              className={`tesela cat-${f.categoria}${abierto ? ' iluminada' : ''}${abierta === f.id ? ' abierta' : ''}${descubiertas.has(f.id) ? ' descubierta' : ''}`}
            >
              <button
                type="button"
                className="tesela-frente"
                aria-expanded={abierto}
                aria-controls={`folio-${f.id}`}
                onClick={() => abrir(f)}
                disabled={todasALaLuz}
              >
                <span className="capital" aria-hidden="true">
                  {capital(f.nombre)}
                </span>
                <span className="tesela-icono" aria-hidden="true">
                  {f.icono}
                </span>
                <span className="tesela-nombre">{f.nombre}</span>
                {f.rol && <span className="tesela-rol">{f.rol}</span>}
              </button>
              {abierto && (
                <div className="tesela-luz" id={`folio-${f.id}`}>
                  <p className="tesela-desc">{f.descripcion}</p>
                  {f.versiculo ? (
                    <blockquote className="chronicle-verse">
                      «{f.versiculo}»<span className="verse-ref">{f.referencia}</span>
                    </blockquote>
                  ) : (
                    <p className="verse-ref">{f.referencia}</p>
                  )}
                  {abierta === f.id && !todasALaLuz && (
                    <button
                      type="button"
                      className="tesela-cerrar"
                      onClick={() => setAbierta(null)}
                      aria-label={`Cerrar ${f.nombre}`}
                    >
                      <X aria-hidden />
                    </button>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
