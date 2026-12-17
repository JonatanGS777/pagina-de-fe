import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowRight, BookOpenText, Clock } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { PieContenido } from '@/compartido/PieContenido'
import { ESTUDIOS, FILTROS, INTRO, INVITACION, PORTADA, VERSICULO } from './contenido'
import {
  altoDelLomo,
  ANTIGUO,
  APARTE,
  coincide,
  estudioDelLibro,
  estudioPorId,
  marcador,
  NUEVO,
  UBICACION,
  type Estudio,
  type Libro,
} from './canon'

const fotoDe = (e: Estudio) => `/images/${e.imagen}.webp`
const nombreFiltro = (id: string) => FILTROS.find((f) => f.id === id)?.nombre ?? id

function estudioDelHash(): string | null {
  return new URLSearchParams(window.location.hash.slice(1)).get('estudio')
}

/** Temas exegéticos como un estante con los 66 libros: los que tienen estudio se iluminan. */
export function Pagina() {
  const [filtro, setFiltro] = useState('all')
  const [elegidoId, setElegidoId] = useState(() => estudioPorId(estudioDelHash()).id)
  const elegido = estudioPorId(elegidoId)
  const biblioteca = useRef<HTMLElement>(null)

  // En pantallas angostas los estantes se deslizan de lado: se centran en el libro elegido
  // (o en el primero con estudio) para que se vea sin tener que buscarlo.
  useEffect(() => {
    biblioteca.current?.querySelectorAll<HTMLElement>('.tabla').forEach((tabla) => {
      if (tabla.scrollWidth <= tabla.clientWidth) return
      const libro =
        tabla.querySelector<HTMLElement>('.lomo-estudio:has([aria-pressed="true"])') ??
        tabla.querySelector<HTMLElement>('.lomo-estudio')
      if (libro) tabla.scrollLeft = libro.offsetLeft - tabla.offsetLeft - tabla.clientWidth / 2 + libro.clientWidth / 2
    })
  }, [elegidoId])

  useEffect(() => {
    const alCambiar = () => {
      const id = estudioDelHash()
      if (id) setElegidoId(estudioPorId(id).id)
    }
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  const elegir = (id: string) => {
    setElegidoId(id)
    history.replaceState(null, '', `#estudio=${id}`)
  }

  const filtrar = (id: string) => {
    setFiltro(id)
    if (!coincide(elegido, id)) {
      const primero = ESTUDIOS.find((e) => coincide(e, id))
      if (primero) elegir(primero.id)
    }
  }

  const lomo = (libro: Libro, i: number) => {
    const estudio = estudioDelLibro(libro.nombre)
    const estilo = { '--alto': altoDelLomo(libro.capitulos), '--cuero': `var(--cuero-${i % 6})` } as CSSProperties
    if (!estudio) {
      return (
        <li key={libro.nombre} className="lomo" style={estilo} aria-hidden>
          <span className="lomo-nombre">{libro.nombre}</span>
        </li>
      )
    }
    const activo = coincide(estudio, filtro)
    const m = marcador(estudio)
    return (
      <li key={libro.nombre} className="lomo lomo-estudio" style={estilo}>
        <button
          type="button"
          aria-pressed={estudio.id === elegido.id}
          aria-controls="ficha"
          disabled={!activo}
          onClick={() => elegir(estudio.id)}
          aria-label={`${libro.nombre} ${UBICACION[estudio.id]?.capitulo}: ${estudio.titulo}`}
        >
          <span className="lomo-capitulo" aria-hidden>
            {UBICACION[estudio.id]?.capitulo}
          </span>
          {m !== null && <span className="lomo-marca" style={{ '--marca': m } as CSSProperties} aria-hidden />}
          <span className="lomo-nombre">{libro.nombre}</span>
        </button>
      </li>
    )
  }

  const u = UBICACION[elegido.id]

  return (
    <>
      <EncabezadoSitio actual="/page/Estudios Exegéticos/temas-exegeticos.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <div className="portada-texto">
          <p className="portada-seccion">{PORTADA.seccion}</p>
          <h1 id="titulo-portada">{PORTADA.titulo}</h1>
          <p className="portada-lema">{PORTADA.lema}</p>
        </div>
      </section>

      <main>
        <section className="intro" aria-labelledby="titulo-intro">
          <h2 id="titulo-intro">{INTRO.titulo}</h2>
          <p>{INTRO.texto}</p>
        </section>

        <section ref={biblioteca} className="biblioteca" aria-label="Estudios por libro">
          <div className="filtros" role="group" aria-label="Mostrar">
            {FILTROS.map((f) => (
              <button key={f.id} type="button" aria-pressed={filtro === f.id} onClick={() => filtrar(f.id)}>
                {f.nombre}
                <span className="filtros-cuenta">{ESTUDIOS.filter((e) => coincide(e, f.id)).length}</span>
              </button>
            ))}
          </div>

          <p className="ayuda">Toca un libro con marcador para abrir su estudio.</p>

          <div className="estante">
            <p className="estante-nombre">{nombreFiltro('antiguo-testamento')}</p>
            <ol className="tabla tabla-at">{ANTIGUO.map(lomo)}</ol>
          </div>
          <div className="estante">
            <p className="estante-nombre">{nombreFiltro('nuevo-testamento')}</p>
            <div className="tabla-fila">
              <ol className="tabla tabla-nt">{NUEVO.map((l, i) => lomo(l, i + 3))}</ol>
              {APARTE.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  className="tomo-aparte"
                  aria-pressed={e.id === elegido.id}
                  aria-controls="ficha"
                  disabled={!coincide(e, filtro)}
                  onClick={() => elegir(e.id)}
                >
                  <BookOpenText aria-hidden />
                  <span>{e.etiqueta}</span>
                </button>
              ))}
            </div>
          </div>

          <article key={elegido.id} id="ficha" className="ficha" aria-live="polite">
            <img className="ficha-foto" src={fotoDe(elegido)} alt={elegido.alt} decoding="async" />
            <div className="ficha-texto">
              <p className="ficha-etiqueta">
                {elegido.etiqueta}
                {u && (
                  <span className="ficha-referencia">
                    {u.libro} {u.capitulo}
                  </span>
                )}
              </p>
              <h2>{elegido.titulo}</h2>
              <p>{elegido.texto}</p>
              <div className="ficha-pie">
                <span className="ficha-lectura">
                  <Clock aria-hidden /> {elegido.lectura}
                </span>
                <a className="boton" href={`/page/Estudios Exegéticos/${elegido.id}.html`}>
                  {elegido.enlace}
                  <ArrowRight aria-hidden />
                </a>
              </div>
            </div>
          </article>
        </section>

        <figure className="versiculo">
          <blockquote>{VERSICULO.texto}</blockquote>
          <figcaption>{VERSICULO.cita}</figcaption>
        </figure>

        <section className="invitacion" aria-labelledby="titulo-invitacion">
          <h2 id="titulo-invitacion">{INVITACION.titulo}</h2>
          <p>{INVITACION.texto}</p>
          <div className="invitacion-botones">
            {INVITACION.botones.map((b, i) => (
              <a key={b.href} className={i === 0 ? 'boton boton-claro' : 'boton boton-borde'} href={b.href}>
                {b.texto}
              </a>
            ))}
          </div>
        </section>
      </main>

      <PieContenido />
    </>
  )
}
