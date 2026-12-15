import { useId, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { CATEGORIAS, PROFECIAS, filtrar, type Categoria } from './datos'

const CLAVE = 'linaje-profecias-vistas'

function leerVistas(): Set<number> {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? '[]')
    return new Set(Array.isArray(guardado) ? guardado.filter((n) => typeof n === 'number') : [])
  } catch {
    return new Set()
  }
}

function guardarVistas(vistas: Set<number>) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify([...vistas]))
  } catch {
    // Sin almacenamiento (ventana privada): el contador vale solo por esta visita.
  }
}

export function Profecias() {
  const [categoria, setCategoria] = useState<Categoria | 'todas'>('todas')
  const [busqueda, setBusqueda] = useState('')
  const [abierta, setAbierta] = useState<number | null>(null)
  const [vistas, setVistas] = useState<Set<number>>(leerVistas)
  const idBuscar = useId()

  const lista = useMemo(() => filtrar(PROFECIAS, categoria, busqueda), [categoria, busqueda])

  const abrir = (n: number) => {
    setAbierta((actual) => (actual === n ? null : n))
    if (!vistas.has(n)) {
      const nuevas = new Set(vistas).add(n)
      setVistas(nuevas)
      guardarVistas(nuevas)
    }
  }

  const avance = vistas.size / PROFECIAS.length

  return (
    <section className="profecias" aria-labelledby="titulo-profecias">
      <div className="container">
        <div className="profecias-cabecera">
          <h2 id="titulo-profecias">Profecías del Antiguo Testamento cumplidas en Cristo</h2>
          <p>
            Exactamente 100 profecías específicas del Antiguo Testamento que encuentran su cumplimiento perfecto en
            Jesucristo. Toca una para ver la profecía y su cumplimiento.
          </p>
        </div>

        <div className="profecias-mando">
          <div className="buscador">
            <label htmlFor={idBuscar} className="solo-lector">
              Buscar una profecía
            </label>
            <Search aria-hidden className="buscador-icono" />
            <input
              id={idBuscar}
              type="search"
              placeholder="Buscar: Belén, Isaías 53, traición..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <div className="avance" aria-label={`Has visto ${vistas.size} de ${PROFECIAS.length} profecías`}>
            <div className="avance-barra">
              <span style={{ width: `${avance * 100}%` }} />
            </div>
            <span>
              Has visto <strong>{vistas.size}</strong> de {PROFECIAS.length}
            </span>
          </div>
        </div>

        <div className="categorias" role="group" aria-label="Categorías">
          {[{ id: 'todas' as const, nombre: 'Todas' }, ...CATEGORIAS].map((c) => {
            const total = c.id === 'todas' ? PROFECIAS.length : PROFECIAS.filter((p) => p.categoria === c.id).length
            return (
              <button
                key={c.id}
                type="button"
                className={`categoria cat-${c.id}`}
                aria-pressed={categoria === c.id}
                onClick={() => setCategoria(c.id)}
              >
                {c.nombre} <span>{total}</span>
              </button>
            )
          })}
        </div>

        <p className="resultado" aria-live="polite">
          {lista.length === 0
            ? 'Ninguna profecía coincide con la búsqueda. Prueba con otro nombre o cita.'
            : `${lista.length} ${lista.length === 1 ? 'profecía' : 'profecías'}`}
        </p>

        <ol className="rejilla">
          {lista.map((p) => {
            const abiertaAhora = abierta === p.n
            return (
              <li key={p.n} className={`tarjeta cat-${p.categoria}${abiertaAhora ? ' abierta' : ''}`}>
                <button type="button" onClick={() => abrir(p.n)} aria-expanded={abiertaAhora}>
                  <span className="tarjeta-numero">{p.n}</span>
                  <span className="tarjeta-titulo">{p.titulo}</span>
                  {vistas.has(p.n) && <span className="tarjeta-vista">vista</span>}
                </button>
                {abiertaAhora && (
                  <div className="tarjeta-par">
                    <div>
                      <small>Profecía</small>
                      <strong>{p.profecia}</strong>
                    </div>
                    <div className="flecha" aria-hidden="true" />
                    <div>
                      <small>Cumplimiento</small>
                      <strong>{p.cumplimiento}</strong>
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ol>

        {busqueda && (
          <button type="button" className="limpiar" onClick={() => setBusqueda('')}>
            <X aria-hidden /> Quitar la búsqueda
          </button>
        )}
      </div>
    </section>
  )
}
