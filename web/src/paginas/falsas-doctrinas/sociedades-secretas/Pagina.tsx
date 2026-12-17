import { useState } from 'react'
import {
  Banknote,
  Bird,
  Box,
  Brain,
  BookOpen,
  DraftingCompass,
  Dna,
  Earth,
  ExternalLink,
  Eye,
  EyeOff,
  Flower2,
  Library,
  Network,
  Pyramid,
  SatelliteDish,
  Skull,
  Star,
  Swords,
  TriangleAlert,
  Vote,
  type LucideIcon,
} from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import {
  BIBLICA,
  INFLUENCIA,
  INTRODUCCION,
  LUCAS,
  NOTA,
  QUE_SON,
  REFERENCIAS,
  SIMBOLOGIA,
  SUJETOS_TITULO,
  TITULO,
} from './contenido'
import { EN_ORDEN } from './tiempo'
import { Linea } from './Linea'
import { PieContenido } from '@/compartido/PieContenido'

// Un ícono por cada influencia y cada símbolo, en el orden del texto.
const ICONOS_INFLUENCIA: LucideIcon[] = [Banknote, Vote, Swords, EyeOff, Library]
// Los mismos íconos que tenía cada referencia en la página vieja, ahora de Lucide.
const ICONOS_REFERENCIA: LucideIcon[] = [Brain, Earth, Dna, Network, Box, SatelliteDish]
const ICONOS_SIMBOLO: LucideIcon[] = [Eye, DraftingCompass, Flower2, Skull, Pyramid, Bird, Star]

/** La sociedad elegida se guarda en la dirección (#sociedad=illuminati) para poder compartirla. */
function sociedadDeLaDireccion(): string {
  const id = new URLSearchParams(window.location.hash.slice(1)).get('sociedad')
  return EN_ORDEN.find((s) => s.id === id)?.id ?? EN_ORDEN[0].id
}

const SECCIONES = [
  { id: 'que-son', texto: '¿Qué son?' },
  { id: 'sujetos', texto: 'En el tiempo' },
  { id: 'influencia', texto: 'Influencia' },
  { id: 'simbologia', texto: 'Símbolos' },
  { id: 'biblica', texto: 'Perspectiva bíblica' },
  { id: 'referencias', texto: 'Referencias' },
]

/** Sociedades secretas: seis sociedades sobre una línea de nueve siglos, y la luz de las Escrituras. */
export function Pagina() {
  const [elegida, setElegida] = useState(sociedadDeLaDireccion)

  const elegir = (id: string) => {
    setElegida(id)
    window.history.replaceState(null, '', `#sociedad=${id}`)
  }

  return (
    <>
      <EncabezadoSitio actual="/page/Falsas Doctrinas/sociedades-secretas.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <div className="portada-texto">
          <p className="portada-seccion">Falsas doctrinas</p>
          <h1 id="titulo-portada">{TITULO}</h1>
          <p className="portada-intro">{INTRODUCCION}</p>
        </div>
        <figure className="portada-verso">
          <blockquote>{LUCAS.texto}</blockquote>
          <figcaption>{LUCAS.cita}</figcaption>
        </figure>
      </section>

      {/* div y no nav: las reglas del menú del sitio (nav) lo esconderían en el celular. */}
      <div className="indice" role="navigation" aria-label="Secciones">
        <ol>
          {SECCIONES.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.texto}</a>
            </li>
          ))}
        </ol>
      </div>

      <main>
        <section id="que-son" className="bloque bloque-estrecho" aria-labelledby="titulo-que-son">
          <h2 id="titulo-que-son">{QUE_SON.titulo}</h2>
          {QUE_SON.parrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section id="sujetos" className="bloque bloque-linea" aria-labelledby="titulo-sujetos">
          <div className="bloque-cabeza">
            <h2 id="titulo-sujetos">{SUJETOS_TITULO}</h2>
            <p className="bloque-ayuda">Seis sociedades en nueve siglos. Toca una fecha para abrir su ficha.</p>
          </div>
          <Linea elegida={elegida} elegir={elegir} />
        </section>

        <section id="influencia" className="bloque bloque-estrecho" aria-labelledby="titulo-influencia">
          <h2 id="titulo-influencia">{INFLUENCIA.titulo}</h2>
          <p>{INFLUENCIA.intro}</p>
          <p>{INFLUENCIA.antesDeLaLista}</p>
          <ul className="influencias">
            {INFLUENCIA.lista.map((t, i) => {
              const Icono = ICONOS_INFLUENCIA[i]
              return (
                <li key={t}>
                  <Icono aria-hidden />
                  {t}
                </li>
              )
            })}
          </ul>
          <p className="aviso">
            <TriangleAlert aria-hidden />
            <span>{INFLUENCIA.nota}</span>
          </p>
        </section>

        <section id="simbologia" className="bloque" aria-labelledby="titulo-simbologia">
          <div className="bloque-estrecho">
            <h2 id="titulo-simbologia">{SIMBOLOGIA.titulo}</h2>
            <p>{SIMBOLOGIA.intro}</p>
          </div>
          <ul className="simbolos">
            {SIMBOLOGIA.simbolos.map((t, i) => {
              const Icono = ICONOS_SIMBOLO[i]
              return (
                <li key={t}>
                  <Icono aria-hidden strokeWidth={1.4} />
                  <span>{t}</span>
                </li>
              )
            })}
          </ul>
          <p className="bloque-estrecho">{SIMBOLOGIA.rituales}</p>
        </section>

        <section id="biblica" className="bloque-luz" aria-labelledby="titulo-biblica">
          <div className="bloque-estrecho">
            <BookOpen className="luz-cruz" aria-hidden strokeWidth={1.2} />
            <h2 id="titulo-biblica">{BIBLICA.titulo}</h2>
            <p>{BIBLICA.intro}</p>
            <p>{BIBLICA.antesDeLaLista}</p>
          </div>
          <ul className="versiculos">
            {BIBLICA.versiculos.map((v) => (
              <li key={v.cita}>
                <blockquote>"{v.texto}"</blockquote>
                <cite>{v.cita}</cite>
              </li>
            ))}
          </ul>
          <p className="bloque-estrecho luz-cierre">{BIBLICA.cierre}</p>
        </section>

        <section className="bloque bloque-estrecho nota" aria-labelledby="titulo-nota">
          <h2 id="titulo-nota">{NOTA.titulo}</h2>
          <p>{NOTA.texto}</p>
        </section>

        <section id="referencias" className="bloque" aria-labelledby="titulo-referencias">
          <div className="bloque-estrecho">
            <h2 id="titulo-referencias">{REFERENCIAS.titulo}</h2>
            <p>{REFERENCIAS.nota}</p>
          </div>
          <ul className="referencias">
            {REFERENCIAS.lista.map((r, i) => {
              const Icono = ICONOS_REFERENCIA[i]
              return (
                <li key={r.url}>
                  <h3>
                    <Icono aria-hidden />
                    {r.titulo}
                  </h3>
                  <p>{r.texto}</p>
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    {r.enlace}
                    <ExternalLink aria-hidden />
                  </a>
                </li>
              )
            })}
          </ul>
        </section>
      </main>

      <PieContenido />
    </>
  )
}
