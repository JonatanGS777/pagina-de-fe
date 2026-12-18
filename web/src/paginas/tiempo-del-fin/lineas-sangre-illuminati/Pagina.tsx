import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { AlertTriangle, ArrowLeft, BookOpen, ExternalLink, Landmark, ScrollText, Sparkle } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { BarraDeLectura } from '../BarraDeLectura'
import { crearLectura } from '../Citas'
import { DERECHOS_RVR1960 } from '../rvr1960'
import { ANEXO as ANEXO_JSON, PORTADA, REFERENCIAS, SECCIONES as SECCIONES_JSON } from './contenido'
import {
  corregir,
  ENLACES_REFERENCIAS,
  NOMBRADAS_EN_LA_COMPARATIVA,
  nombreDeFamilia,
  partirTitulo,
  VERSICULOS_RVR1960,
  VERSICULOS_TOCABLES,
} from './datos'

const ACTUAL = '/page/Tiempo del Fin/lineas-sangre-illuminati.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'

type Bloque =
  | { tipo: 'parrafo'; texto: string; entrada?: boolean }
  | { tipo: 'nota'; texto: string }
  | { tipo: 'rollo'; elementos: string[] }
  | { tipo: 'cita'; texto: string; autor: string }
  | { tipo: 'registro'; titulo: string; sello: string; elementos: string[]; nota: string }
  | { tipo: 'versiculo'; texto: string; cita: string }
type Registro = Extract<Bloque, { tipo: 'registro' }>

/** El extractor guarda los bloques como JSON; aquí se les da su forma. */
const SECCIONES = SECCIONES_JSON as unknown as { id: string; titulo: string; bloques: Bloque[] }[]
const ANEXO = ANEXO_JSON as unknown as { titulo: string; bloques: Bloque[] }

const Lectura = crearLectura(VERSICULOS_TOCABLES)

/** ** marca negrita y _ _ cursiva, como en la página vieja. */
function formato(texto: string): ReactNode {
  return texto.split('**').map((trozo, i) => {
    const cursivas = trozo
      .split('_')
      .map((t, j) => (j % 2 === 1 ? <em key={j}>{t}</em> : <Fragment key={j}>{t}</Fragment>))
    return i % 2 === 1 ? <strong key={i}>{cursivas}</strong> : <Fragment key={i}>{cursivas}</Fragment>
  })
}

const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII']

const INDICE = [
  ...SECCIONES.map((s) => ({ id: s.id, ...partirTitulo(s.titulo) })),
  { id: 'anexo', numero: null, texto: 'Anexo bíblico' },
  { id: 'referencias', numero: null, texto: REFERENCIAS.titulo },
]

function useSeccionActual() {
  const [actual, setActual] = useState<string | null>(null)
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActual(e.target.id)
      },
      { rootMargin: '-30% 0px -65% 0px' },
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
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={s.id === actual ? 'location' : undefined}>
              {s.numero && <span className="indice-numero">{s.numero}</span>}
              {s.texto}
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Los tres registros en columnas, con las familias de la comparativa final marcadas. */
function Registros({ registros }: { registros: Registro[] }) {
  const listas = registros.map((r) => r.elementos.map((e) => nombreDeFamilia(corregir(e))))
  const [primero, , tercero] = listas
  const nota = (nombre: string, i: number) => {
    if (i === 0 && !tercero.includes(nombre)) return 'no está en el registro III'
    if (i === 2 && !primero.includes(nombre)) return 'no está en el registro I'
    return null
  }
  return (
    <>
      <p className="registros-clave">
        <span className="marca" aria-hidden="true" /> Familia nombrada en la comparativa final del texto
      </p>
      <div className="registros">
        {registros.map((r, i) => (
          <div key={r.titulo} className="registro">
            <h3 className="registro-titulo">
              <ScrollText aria-hidden="true" size={17} />
              {corregir(r.titulo)}
            </h3>
            <ol>
              {listas[i].map((nombre) => {
                const marcada = NOMBRADAS_EN_LA_COMPARATIVA.some((n) => nombre.includes(n))
                const aviso = nota(nombre, i)
                return (
                  <li key={nombre} className={marcada ? 'marcada' : undefined}>
                    <span>
                      {nombre}
                      {marcada && <span className="sr-only"> (nombrada en la comparativa final)</span>}
                    </span>
                    {aviso && <span className="registro-aviso">{aviso}</span>}
                  </li>
                )
              })}
            </ol>
            <p className="registro-nota">{formato(corregir(r.nota))}</p>
          </div>
        ))}
      </div>
    </>
  )
}

function Bloques({ bloques }: { bloques: Bloque[] }) {
  const registros = bloques.filter((b): b is Registro => b.tipo === 'registro')
  return (
    <>
      {bloques.map((b, i) => {
        switch (b.tipo) {
          case 'parrafo':
            return b.texto.includes('1 Pedro 5:8') || b.texto.includes('Apocalipsis 11:15') ? (
              <Lectura key={i} texto={corregir(b.texto)} />
            ) : (
              <p key={i} className={b.entrada ? 'entrada' : undefined}>
                {formato(corregir(b.texto))}
              </p>
            )
          case 'nota':
            return (
              <div key={i} className="nota">
                {formato(corregir(b.texto))}
              </div>
            )
          case 'rollo':
            return (
              <ol key={i} className="rollo">
                {b.elementos.map((e, j) => (
                  <li key={e}>
                    <span className="rollo-numero" aria-hidden="true">
                      {ROMANOS[j]}
                    </span>
                    {e}
                  </li>
                ))}
              </ol>
            )
          case 'cita':
            return (
              <figure key={i} className="testimonio">
                <blockquote>
                  <p>{formato(corregir(b.texto))}</p>
                </blockquote>
                <figcaption>{corregir(b.autor)}</figcaption>
              </figure>
            )
          case 'registro':
            return b === registros[0] ? <Registros key={i} registros={registros} /> : null
          case 'versiculo': {
            const cita = corregir(b.cita)
            return (
              <figure key={i} className="versiculo">
                <blockquote>
                  <p>«{VERSICULOS_RVR1960[cita]}»</p>
                </blockquote>
                <figcaption>{cita}, Reina-Valera 1960</figcaption>
              </figure>
            )
          }
        }
      })}
    </>
  )
}

export function Pagina() {
  return (
    <>
      <BarraDeLectura />
      <EncabezadoSitio actual={ACTUAL} />
      <main className="ls">
        <div className="ls-volver">
          <a className="volver" href={INTRODUCCION}>
            <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
          </a>
        </div>
        <section className="portada">
          <div className="sello" aria-hidden="true">
            <Landmark size={26} strokeWidth={1.6} />
          </div>
          <h1>{formato(PORTADA.titulo)}</h1>
          <p className="meta">
            {PORTADA.meta.map((m, i) => (
              <span key={i}>{formato(corregir(m))}</span>
            ))}
          </p>
          <div className="ornamento" aria-hidden="true">
            <Sparkle size={13} strokeWidth={1.8} />
          </div>
        </section>

        <div className="ls-cuerpo">
          <Indice />
          <div className="ls-articulo">
            {SECCIONES.map((s) => {
              const t = partirTitulo(s.titulo)
              return (
                <section key={s.id} id={s.id} className="hoja" aria-labelledby={`${s.id}-titulo`}>
                  <h2 id={`${s.id}-titulo`}>
                    {t.numero && <span className="hoja-numero">{t.numero}</span>}
                    {t.texto}
                  </h2>
                  <Bloques bloques={s.bloques} />
                </section>
              )
            })}

            <section id="anexo" className="anexo" aria-labelledby="anexo-titulo">
              <h2 id="anexo-titulo">
                <BookOpen aria-hidden="true" size={20} />
                {corregir(ANEXO.titulo)}
              </h2>
              <Bloques bloques={ANEXO.bloques} />
              <p className="derechos">{DERECHOS_RVR1960}</p>
            </section>

            <section id="referencias" className="referencias" aria-labelledby="referencias-titulo">
              <h2 id="referencias-titulo">{REFERENCIAS.titulo}</h2>
              <p className="referencias-texto">{REFERENCIAS.texto}</p>
              <ul>
                {REFERENCIAS.fuentes.map((f, i) => (
                  <li key={f}>
                    <a href={ENLACES_REFERENCIAS[i]} target="_blank" rel="noopener noreferrer">
                      {corregir(f)} <ExternalLink aria-hidden="true" size={13} />
                      <span className="sr-only"> (se abre en otra pestaña)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="ficha">
                {REFERENCIAS.ficha.map((f, i) => (
                  <span key={i}>{formato(corregir(f))}</span>
                ))}
              </p>
              <p className="aviso">
                <AlertTriangle aria-hidden="true" size={16} />
                <span>{formato(REFERENCIAS.aviso)}</span>
              </p>
              <p className="referencias-pie">{REFERENCIAS.pie}</p>
              <a className="boton" href={INTRODUCCION}>
                <ArrowLeft aria-hidden="true" size={18} /> Regresar a Tiempo del fin
              </a>
            </section>
          </div>
        </div>
      </main>
      <PieContenido />
    </>
  )
}
