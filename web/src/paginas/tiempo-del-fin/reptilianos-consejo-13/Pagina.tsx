import { Fragment, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowUp, Crown, ExternalLink, X } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { conNegritas } from '../Citas'
import { BLOQUES, PORTADA, REFERENCIAS } from './contenido'
import { CARPETA_IMAGENES, corregir, IMAGENES } from './datos'

const ACTUAL = '/page/Tiempo del Fin/reptilianos-consejo-13.html'
const INTRODUCCION = '/page/Tiempo%20del%20Fin/introduccion.html'

const FAMILIAS = BLOQUES.find((b) => b.tipo === 'familias')!.elementos!.map(corregir)
/** La única cursiva del artículo viene entre * *. */
const conCursiva = (texto: string) =>
  texto.split('*').map((t, i) => (i % 2 === 1 ? <em key={i}>{t}</em> : <Fragment key={i}>{t}</Fragment>))

const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII']

/** La barra fina de arriba: cuánto del artículo llevas leído. */
function BarraDeLectura() {
  const [avance, setAvance] = useState(0)
  const [arriba, setArriba] = useState(true)
  useEffect(() => {
    const medir = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setAvance(h > 0 ? Math.min(1, window.scrollY / h) : 0)
      setArriba(window.scrollY < 400)
    }
    medir()
    window.addEventListener('scroll', medir, { passive: true })
    window.addEventListener('resize', medir)
    return () => {
      window.removeEventListener('scroll', medir)
      window.removeEventListener('resize', medir)
    }
  }, [])
  return (
    <>
      <div
        className="lectura"
        role="progressbar"
        aria-label="Avance de la lectura"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(avance * 100)}
        style={{ transform: `scaleX(${avance})` }}
      />
      <button
        type="button"
        className={`a-arriba${arriba ? '' : ' visible'}`}
        aria-label="Volver arriba"
        tabIndex={arriba ? -1 : 0}
        onClick={() => window.scrollTo({ top: 0 })}
      >
        <ArrowUp aria-hidden="true" size={20} />
      </button>
    </>
  )
}

/** La imagen en grande, dentro de la página. */
function Visor({ numero, cerrar }: { numero: number | null; cerrar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (numero !== null && !d.open) d.showModal()
    if (numero === null && d.open) d.close()
  }, [numero])
  const img = numero !== null ? IMAGENES[numero] : null
  return (
    <dialog
      ref={ref}
      className="visor"
      aria-label={img?.alt ?? 'Imagen'}
      onClose={cerrar}
      onClick={(e) => {
        if (e.target === e.currentTarget) cerrar()
      }}
    >
      {img && (
        <>
          <img src={CARPETA_IMAGENES + img.archivo} alt={img.alt} width={img.ancho} height={img.alto} />
          <button type="button" className="visor-cerrar" onClick={cerrar} autoFocus>
            <X aria-hidden="true" size={18} /> Cerrar
          </button>
        </>
      )}
    </dialog>
  )
}

function Rollo() {
  return (
    <ol id="familias" className="rollo">
      {FAMILIAS.map((f, i) => (
        <li key={f}>
          <span className="rollo-numero" aria-hidden="true">
            {ROMANOS[i]}
          </span>
          {f}
        </li>
      ))}
    </ol>
  )
}

/** Las 13 familias fijas a un lado en la computadora, como referencia mientras se lee. */
function RolloLateral() {
  return (
    <aside className="rollo-lateral" aria-labelledby="rollo-lateral-titulo">
      <p id="rollo-lateral-titulo" className="rollo-lateral-titulo">
        <a href="#familias">Las 13 familias</a>
      </p>
      <ol>
        {FAMILIAS.map((f, i) => (
          <li key={f}>
            <span aria-hidden="true">{ROMANOS[i]}</span> {f.replace(/ \(.*$/, '').replace(/,.*$/, '')}
          </li>
        ))}
      </ol>
    </aside>
  )
}

function Articulo({ abrir }: { abrir: (n: number) => void }) {
  let primero = true
  return (
    <article className="articulo" id="articulo">
      {BLOQUES.map((b, i) => {
        if (b.tipo === 'parrafo') {
          const capital = primero
          primero = false
          return (
            <p key={i} className={capital ? 'capital' : undefined}>
              {conCursiva(b.texto!)}
            </p>
          )
        }
        if (b.tipo === 'nota')
          return (
            <p key={i} className="nota">
              {b.texto}
            </p>
          )
        if (b.tipo === 'familias') return <Rollo key={i} />
        if (b.tipo === 'lista')
          return (
            <ul key={i}>
              {b.elementos!.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          )
        const img = IMAGENES[b.numero!]
        return (
          <figure key={i}>
            <button
              type="button"
              className="lamina"
              onClick={() => abrir(b.numero!)}
              aria-label={`Ver en grande: ${img.alt}`}
            >
              <img
                src={CARPETA_IMAGENES + img.archivo}
                alt={img.alt}
                width={img.ancho}
                height={img.alto}
                loading="lazy"
              />
            </button>
            {b.pie && <figcaption>{b.pie}</figcaption>}
          </figure>
        )
      })}
    </article>
  )
}

export function Pagina() {
  const [imagen, setImagen] = useState<number | null>(null)
  return (
    <>
      <BarraDeLectura />
      <EncabezadoSitio actual={ACTUAL} />
      <main className="rep">
        <div className="rep-volver">
          <a className="volver" href={INTRODUCCION}>
            <ArrowLeft aria-hidden="true" size={16} /> Tiempo del fin
          </a>
        </div>
        <section className="portada">
          <div className="sello" aria-hidden="true">
            <Crown size={26} strokeWidth={1.6} />
          </div>
          <h1>
            {PORTADA.titulo.map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </h1>
          <p className="meta">
            {PORTADA.meta.map((m, i) => (
              <span key={i}>{conNegritas(m)}</span>
            ))}
          </p>
          <div className="ornamento" aria-hidden="true">
            <Crown size={14} strokeWidth={1.8} />
          </div>
        </section>

        <div className="rep-cuerpo">
          <RolloLateral />
          <Articulo abrir={setImagen} />
        </div>

        <section className="referencias" id="referencias" aria-labelledby="referencias-titulo">
          <h2 id="referencias-titulo">{REFERENCIAS.titulo}</h2>
          <p className="referencias-texto">{REFERENCIAS.texto}</p>
          <ul>
            {REFERENCIAS.enlaces.map((e) => (
              <li key={e.url}>
                <a href={e.url} target="_blank" rel="noopener noreferrer">
                  {corregir(e.texto)} <ExternalLink aria-hidden="true" size={13} />
                  <span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="ficha">
            {REFERENCIAS.ficha.map((f, i) => (
              <span key={i}>{conNegritas(corregir(f))}</span>
            ))}
          </p>
          <p className="referencias-pie">{REFERENCIAS.pie}</p>
          <a className="boton" href={INTRODUCCION}>
            <ArrowLeft aria-hidden="true" size={18} /> Regresar a Tiempo del fin
          </a>
        </section>
      </main>
      <PieContenido />
      <Visor numero={imagen} cerrar={() => setImagen(null)} />
    </>
  )
}
