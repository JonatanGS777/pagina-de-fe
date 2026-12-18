import { useEffect, useId, useState, type CSSProperties } from 'react'
import { ArrowLeft } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { crearLectura } from '../Citas'
import { COMPARACION, CORRIENTES, INDICE, PORTADA, SECCIONES } from './contenido'
import { corregir, DERECHOS_RVR1960, ETAPAS, NIVELES, RAMAS_ARBOL, VERSICULOS } from './datos'

const ACTUAL = '/page/Tiempo del Fin/escatologia.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'
const ROMANOS = ['I', 'II', 'III', 'IV', 'V']
const Lectura = crearLectura(VERSICULOS)

type Bloque = (typeof SECCIONES)[number]['bloques'][number]

/** Nombre de la corriente sin el número que la tabla vieja le ponía delante («I · Amilenialismo reformado»). */
const nombreFila = (celda: string) => celda.split(' · ').pop() ?? celda

function Bloques({ bloques }: { bloques: Bloque[] }) {
  return (
    <>
      {bloques.map((b, i) => {
        switch (b.tipo) {
          case 'parrafo':
            return <Lectura key={i} texto={corregir(b.texto!)} />
          case 'subtitulo':
            return <h3 key={i}>{b.texto}</h3>
          case 'etapa':
            return (
              <p key={i} className="etapa">
                {ETAPAS[b.indice!]}
              </p>
            )
          case 'lista':
            return (
              <ul key={i} className="lista">
                {b.items!.map((x) => (
                  <li key={x}>
                    <Lectura texto={corregir(x)} como="span" />
                  </li>
                ))}
              </ul>
            )
          default:
            return (
              <div key={i} className={b.tipo}>
                {b.parrafos!.map((p) => (
                  <Lectura key={p} texto={corregir(p)} />
                ))}
              </div>
            )
        }
      })}
    </>
  )
}

/** El linaje como un árbol: la raíz en Agustín, el tronco en la Reforma y una punta por cada corriente. */
function Arbol() {
  const x = (columna: number) => (columna - 0.5) * 100
  const y = (nivel: number) => 500 - (nivel + 0.5) * 100
  const trazos = RAMAS_ARBOL.map((r) => {
    if (r.de === 'tronco' && r.columna === 3) return 'M250 500 V0'
    const desdeX = r.de === 'tronco' ? 250 : x(RAMAS_ARBOL.find((o) => o.id === r.de)!.columna)
    const y0 = y(r.nace) + 30
    return `M${desdeX} ${y0} C${desdeX} ${y0 - 45}, ${x(r.columna)} ${y0 - 35}, ${x(r.columna)} ${y0 - 80} V0`
  })
  return (
    <div className="arbol" role="group" aria-label="Árbol del linaje: de Agustín a las cinco corrientes">
      <ol className="arbol-puntas">
        {RAMAS_ARBOL.map((r) => {
          const i = CORRIENTES.ramas.findIndex((c) => c.id === r.id)
          return (
            <li key={r.id} style={{ '--columna': r.columna + 1 } as CSSProperties}>
              <a href={`#${r.id}`}>
                <span className="arbol-numero">{ROMANOS[i]}</span>
                <span className="arbol-nombre">{CORRIENTES.ramas[i].titulo}</span>
              </a>
            </li>
          )
        })}
      </ol>
      {NIVELES.map((n, i) => (
        <p key={n} className="arbol-nivel" style={{ '--fila': 6 - i } as CSSProperties}>
          {n}
        </p>
      ))}
      <svg className="arbol-trazos" viewBox="0 0 500 500" preserveAspectRatio="none" aria-hidden="true">
        <path
          className="arbol-raices"
          d="M250 470 C240 485, 215 492, 195 500 M250 470 C260 485, 285 492, 305 500 M250 480 V500"
        />
        {trazos.map((d, i) => (
          <path key={RAMAS_ARBOL[i].id} d={d} className={i === 2 ? 'arbol-tronco' : undefined} />
        ))}
      </svg>
      <ol className="arbol-leyenda">
        {CORRIENTES.ramas.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`}>
              <span className="arbol-numero">{ROMANOS[i]}</span> {c.titulo}
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

function useSeccionActual() {
  const [actual, setActual] = useState<string | null>(null)
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(e.target.id)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    for (const s of INDICE) {
      const el = document.getElementById(s.id)
      if (el) observador.observe(el)
    }
    return () => observador.disconnect()
  }, [])
  return actual
}

function Indice() {
  const actual = useSeccionActual()
  return (
    <div className="indice" role="navigation" aria-label="Contenido de la página">
      <ol>
        {INDICE.map((s) => (
          <li key={s.id} className={s.id.startsWith('corrientes-') ? 'indice-rama' : undefined}>
            <a href={`#${s.id}`} aria-current={s.id === actual ? 'location' : undefined}>
              {s.texto}
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Seccion({ id }: { id: string }) {
  const s = SECCIONES.find((x) => x.id === id)!
  return (
    <section id={s.id} className={`seccion seccion-${s.id}`} aria-labelledby={`${s.id}-titulo`}>
      <h2 id={`${s.id}-titulo`}>{s.titulo}</h2>
      <div className="bloques">
        <Bloques bloques={s.bloques} />
      </div>
    </section>
  )
}

/** En el celular el cuadro de cinco corrientes no cabe: se eligen dos y se leen lado a lado. */
function Comparador() {
  const [elegidas, setElegidas] = useState([0, 3])
  const base = useId()
  const filas = COMPARACION.filas
  return (
    <div className="comparador">
      <div className="comparador-elegir">
        {elegidas.map((e, lado) => (
          <label key={lado} htmlFor={`${base}-${lado}`}>
            {lado === 0 ? 'Primera corriente' : 'Segunda corriente'}
            <select
              id={`${base}-${lado}`}
              value={e}
              onChange={(ev) => setElegidas((v) => v.map((x, j) => (j === lado ? Number(ev.target.value) : x)))}
            >
              {filas.map((f, i) => (
                <option key={f[0]} value={i}>
                  {nombreFila(f[0])}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <dl>
        {COMPARACION.columnas.slice(1).map((col, j) => (
          <div key={col} className="comparador-fila">
            <dt>{col}</dt>
            {elegidas.map((e, lado) => (
              <dd key={lado}>
                <span className="comparador-quien">{nombreFila(filas[e][0])}</span>
                {corregir(filas[e][j + 1])}
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </div>
  )
}

export function Pagina() {
  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="es">
        <section className="portada">
          <div className="portada-texto">
            <a className="volver" href={INTRODUCCION}>
              <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
            </a>
            <p className="etiqueta">{PORTADA.etiqueta}</p>
            <h1>{PORTADA.titulo}</h1>
            <p className="portada-lema">{PORTADA.texto}</p>
          </div>
          <Arbol />
        </section>

        <div className="cuerpo">
          <Indice />
          <div className="contenido">
            <Seccion id="introduccion" />
            <Seccion id="fundamentos" />
            <Seccion id="historia" />

            <section id="corrientes" className="seccion" aria-labelledby="corrientes-titulo">
              <h2 id="corrientes-titulo">{CORRIENTES.titulo}</h2>
              <p>{CORRIENTES.texto}</p>
              {CORRIENTES.ramas.map((r, i) => (
                <article key={r.id} id={r.id} className="rama" aria-labelledby={`${r.id}-titulo`}>
                  <p className="rama-numero" aria-hidden="true">
                    {ROMANOS[i]}
                  </p>
                  <h3 id={`${r.id}-titulo`}>{r.titulo}</h3>
                  {r.parrafos.map((p) => (
                    <Lectura key={p} texto={corregir(p)} />
                  ))}
                </article>
              ))}
            </section>

            <section id="comparacion" className="seccion" aria-labelledby="comparacion-titulo">
              <h2 id="comparacion-titulo">{COMPARACION.titulo}</h2>
              <div className="tabla-marco">
                <table>
                  <thead>
                    <tr>
                      {COMPARACION.columnas.map((c) => (
                        <th key={c} scope="col">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARACION.filas.map((f, i) => (
                      <tr key={f[0]}>
                        <th scope="row">
                          <span className="arbol-numero">{ROMANOS[i]}</span> {nombreFila(f[0])}
                        </th>
                        {f.slice(1).map((c, j) => (
                          <td key={j}>{corregir(c)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Comparador />
              <div className="bloques">
                <Bloques bloques={COMPARACION.bloques} />
              </div>
            </section>

            <Seccion id="apocaliptica" />
            <Seccion id="implicaciones" />
            <Seccion id="conclusion" />

            <div className="final">
              <a className="boton" href={INTRODUCCION}>
                <ArrowLeft aria-hidden="true" size={18} /> Regresar a Tiempo del fin
              </a>
              <p className="derechos">{DERECHOS_RVR1960}</p>
            </div>
          </div>
        </div>
      </main>
      <PieContenido />
    </>
  )
}
