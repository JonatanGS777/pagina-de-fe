import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowLeft, Crown, Heart, Scale, Sparkles, type LucideIcon } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { crearLectura } from '../Citas'
import { ATRIBUTOS, CIERRE, DISPENSACIONES, FASES, FUNDAMENTOS, PORTADA, PRESENTACION, PROPOSITO } from './contenido'
import {
  COLUMNAS_CARTA,
  CORRECCIONES_RVR1960,
  DERECHOS_RVR1960,
  INICIO_DISPENSACIONES,
  TRAMOS_FASES,
  VERSICULOS,
} from './datos'

const ACTUAL = '/page/Tiempo del Fin/fundamentos/plan-divino.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'
const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI']
const ICONOS_RASGOS: LucideIcon[] = [Crown, Scale, Heart, Sparkles]
const Lectura = crearLectura(VERSICULOS)

const textoCorregido = (texto: string, cita: string) => CORRECCIONES_RVR1960[cita]?.ahora ?? texto
const imagen = (src: string) => `/page/Tiempo del Fin/images/${src.split('/').pop()}`

function Cita({ texto, cita, className = 'cita' }: { texto: string; cita: string; className?: string }) {
  return (
    <figure className={className}>
      <blockquote>
        <p>{textoCorregido(texto, cita)}</p>
      </blockquote>
      <figcaption>{cita}</figcaption>
    </figure>
  )
}

/** Las seis fases como arcos sobre las siete dispensaciones, en una misma línea de las edades. */
function Carta() {
  const tramo = (desde: number, hasta: number) => ({ '--desde': desde, '--hasta': hasta }) as CSSProperties
  return (
    <div className="carta" role="group" aria-label="Las fases del plan y las dispensaciones en una misma línea">
      <ol className="carta-fases" style={{ '--columnas': COLUMNAS_CARTA } as CSSProperties}>
        {TRAMOS_FASES.map((t) => {
          const i = FASES.findIndex((f) => f.id === t.id)
          const f = FASES[i]
          const punto = 'punto' in t
          return (
            <li
              key={t.id}
              className={punto ? 'carta-punto' : 'carta-arco'}
              style={punto ? tramo(t.punto - 1, t.punto + 1) : tramo(t.desde, t.hasta)}
            >
              <a href={`#${f.id}`}>
                <span className="carta-numero">{ROMANOS[i]}</span>
                <span className="carta-nombre">{f.indice}</span>
              </a>
            </li>
          )
        })}
      </ol>
      <ol className="carta-dispensaciones" style={{ '--columnas': COLUMNAS_CARTA } as CSSProperties}>
        {DISPENSACIONES.lista.map((d, i) => (
          <li key={d.nombre} style={tramo(INICIO_DISPENSACIONES + 2 * i, INICIO_DISPENSACIONES + 2 * i + 2)}>
            <span className="carta-disp-nombre">{d.nombre}</span>
            <span className="carta-disp-periodo">{d.periodo}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function useFaseActual() {
  const [actual, setActual] = useState<string | null>(null)
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(e.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const f of FASES) {
      const el = document.getElementById(f.id)
      if (el) observador.observe(el)
    }
    return () => observador.disconnect()
  }, [])
  return actual
}

function Fases() {
  const actual = useFaseActual()
  return (
    <div className="fases">
      <div className="indice" role="navigation" aria-label="Fases del plan">
        <ol>
          {FASES.map((f, i) => (
            <li key={f.id}>
              <a href={`#${f.id}`} aria-current={f.id === actual ? 'location' : undefined}>
                <span className="indice-numero">{ROMANOS[i]}</span> {f.indice}
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className="fases-cuerpo">
        {FASES.map((f, i) => (
          <section key={f.id} id={f.id} className="fase" aria-labelledby={`${f.id}-titulo`}>
            <p className="fase-numero" aria-hidden="true">
              {ROMANOS[i]}
            </p>
            <h2 id={`${f.id}-titulo`}>{f.titulo}</h2>
            {f.parrafos.map((p) => (
              <Lectura key={p} texto={p} />
            ))}
            <Cita texto={f.cita.texto} cita={f.cita.cita} />
            <ul className="lista">
              {f.items.map((x) => (
                <li key={x}>
                  <Lectura texto={x} como="span" />
                </li>
              ))}
            </ul>
            {'figura' in f && f.figura && (
              <figure className={`lamina${f.id === 'fase-2' ? ' lamina-ancha' : ''}`}>
                <img
                  src={imagen(f.figura.src)}
                  alt={f.figura.alt}
                  width={f.id === 'fase-2' ? 1792 : 1024}
                  height={f.id === 'fase-2' ? 1024 : 1536}
                  loading="lazy"
                />
                <figcaption>{f.figura.pie}</figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}

export function Pagina() {
  return (
    <>
      <EncabezadoSitio actual={ACTUAL} />
      <main className="pd">
        <section className="portada">
          <div className="hoja">
            <a className="volver" href={INTRODUCCION}>
              <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
            </a>
            <p className="etiqueta">{PORTADA.etiqueta}</p>
            <h1>{PORTADA.titulo}</h1>
            <p className="portada-lema">{PORTADA.texto}</p>
          </div>
          <Carta />
        </section>

        <section className="hoja presentacion" aria-labelledby="presentacion-titulo">
          <h2 id="presentacion-titulo">{PRESENTACION.titulo}</h2>
          <p>{PRESENTACION.texto}</p>
        </section>

        <Fases />

        <section className="proposito" aria-labelledby="proposito-titulo">
          <div className="hoja">
            <h2 id="proposito-titulo">{PROPOSITO.titulo}</h2>
            <p>{PROPOSITO.texto}</p>
            <div className="rasgos">
              {PROPOSITO.rasgos.map((r, i) => {
                const Icono = ICONOS_RASGOS[i]
                return (
                  <div key={r.titulo} className="rasgo">
                    <Icono aria-hidden="true" />
                    <h3>{r.titulo}</h3>
                    <p>{r.texto}</p>
                  </div>
                )
              })}
            </div>
            <Cita texto={PROPOSITO.cierre.texto} cita={PROPOSITO.cierre.cita} className="cita cita-centrada" />
          </div>
        </section>

        <section className="hoja" aria-labelledby="dispensaciones-titulo">
          <h2 id="dispensaciones-titulo">{DISPENSACIONES.titulo}</h2>
          <p>{DISPENSACIONES.texto}</p>
          <ol className="dispensaciones">
            {DISPENSACIONES.lista.map((d) => (
              <li key={d.nombre}>
                <span className="disp-nombre">{d.nombre}</span>
                <span className="disp-periodo">{d.periodo}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="hoja" aria-labelledby="atributos-titulo">
          <h2 id="atributos-titulo">{ATRIBUTOS.titulo}</h2>
          <p>{ATRIBUTOS.texto}</p>
          <div className="atributos">
            {ATRIBUTOS.lista.map((a) => (
              <article key={a.nombre} className="atributo">
                <h3>{a.nombre}</h3>
                <p>{a.texto}</p>
                <Cita texto={a.verso.texto} cita={a.verso.cita} className="cita cita-breve" />
              </article>
            ))}
          </div>
        </section>

        <section className="hoja" aria-labelledby="fundamentos-titulo">
          <h2 id="fundamentos-titulo">{FUNDAMENTOS.titulo}</h2>
          <p>{FUNDAMENTOS.texto}</p>
          <div className="fundamentos">
            {FUNDAMENTOS.lista.map((x) => (
              <article key={x.titulo} className="fundamento">
                <h3>{x.titulo}</h3>
                <p className="fundamento-tema">{x.tema}</p>
                <Cita texto={x.texto} cita={x.cita} className="cita cita-breve" />
              </article>
            ))}
          </div>
        </section>

        <section className="cierre" aria-labelledby="cierre-titulo">
          <div className="hoja">
            <h2 id="cierre-titulo">{CIERRE.titulo}</h2>
            {CIERRE.parrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a className="boton" href={INTRODUCCION}>
              <ArrowLeft aria-hidden="true" size={18} /> {CIERRE.enlace.texto}
            </a>
            <p className="derechos">{DERECHOS_RVR1960}</p>
          </div>
        </section>
      </main>
      <PieContenido />
    </>
  )
}
