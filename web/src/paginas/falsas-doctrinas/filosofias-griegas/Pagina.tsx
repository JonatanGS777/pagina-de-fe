import { useEffect, useRef, useState } from 'react'
import { BookOpen, Columns3, History, Mail, MapPin, Phone } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { ADVERTENCIA, CONCLUSIONES, ESCUELAS, INTRODUCCION } from './datos'
import { Escuelas, ICONO } from './Escuelas'
import { Cronologia } from './Cronologia'
import { Comparativa } from './Comparativa'
import { Texto } from './Marcado'
import { Correo } from '@/compartido/Correo'

const OTROS = [
  { id: 'cronologia', texto: 'Cronología', Icono: History },
  { id: 'comparativa', texto: 'Comparativa', Icono: Columns3 },
  { id: 'conclusiones', texto: 'Conclusiones', Icono: BookOpen },
]

const ENLACES = [
  { texto: 'Figuras bíblicas', href: '/page/Figuras Bíblicas/at-a-nt.html' },
  { texto: 'Falsas doctrinas', href: '/page/Falsas Doctrinas/falsasdoctrinas.html' },
  { texto: 'Estudios exegéticos', href: '/page/Estudios Exegéticos/temas-exegeticos.html' },
  { texto: 'Tiempo del fin', href: '/page/Tiempo del Fin/introduccion.html' },
  { texto: 'Época de Jesús', href: '/page/Época de Jesús/estudio-contemporaneo.html' },
  { texto: 'Estudios bíblicos', href: '/page/Estudios Bíblicos/doctrina-basica.html' },
]

function Facebook() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M22 12a10 10 0 1 0-11.5 9.87v-6.98H7.9V12h2.6V9.8c0-2.6 1.55-4 3.9-4 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v6.98A10 10 0 0 0 22 12Z"
      />
    </svg>
  )
}

function YouTube() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.94C18.1 5.6 12 5.6 12 5.6s-6.1 0-7.86.46A2.75 2.75 0 0 0 2.2 8a28.6 28.6 0 0 0 0 8 2.75 2.75 0 0 0 1.94 1.94C5.9 18.4 12 18.4 12 18.4s6.1 0 7.86-.46A2.75 2.75 0 0 0 21.8 16a28.6 28.6 0 0 0 0-8ZM10 15.2V8.8l6 3.2Z"
      />
    </svg>
  )
}

function Instagram() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.6" cy="6.4" r="1.3" fill="currentColor" />
    </svg>
  )
}

const suave = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Filosofías griegas y su influencia en la Biblia: la biblioteca de Alejandría en React. */
export function Pagina() {
  const [escuela, setEscuela] = useState(() => {
    const i = ESCUELAS.findIndex((e) => `#${e.id}` === window.location.hash)
    return Math.max(i, 0)
  })
  const [actual, setActual] = useState<string>('introduccion')
  const secciones = useRef(new Map<string, HTMLElement>())
  const franja = useRef<HTMLDivElement>(null)

  const registrar = (id: string) => (el: HTMLElement | null) => {
    if (el) secciones.current.set(id, el)
    else secciones.current.delete(id)
  }

  // La franja del índice se pega justo bajo el encabezado del sitio, mida lo que mida.
  useEffect(() => {
    const encabezado = document.querySelector('header')
    if (!encabezado) return
    const medir = () =>
      document.documentElement.style.setProperty('--alto-encabezado', `${encabezado.getBoundingClientRect().height}px`)
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(encabezado)
    return () => observador.disconnect()
  }, [])

  // Un enlace viejo a #platonismo (u otra escuela) abre esa escuela.
  useEffect(() => {
    if (ESCUELAS.some((e) => `#${e.id}` === window.location.hash)) {
      secciones.current.get('escuelas')?.scrollIntoView({ block: 'start' })
    }
  }, [])

  // El índice marca el rollo que se está leyendo.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (vistas) => {
        const visible = vistas
          .filter((v) => v.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActual((visible.target as HTMLElement).dataset.rollo!)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    secciones.current.forEach((el) => observador.observe(el))
    return () => observador.disconnect()
  }, [])

  // En el celular la franja se desliza hasta el enlace actual.
  const marcado = actual === 'escuelas' ? ESCUELAS[escuela].id : actual
  useEffect(() => {
    const f = franja.current
    const a = f?.querySelector<HTMLElement>('[aria-current]')
    if (!f || !a || f.scrollWidth <= f.clientWidth) return
    f.scrollTo({ left: a.offsetLeft - (f.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' })
  }, [marcado])

  const irA = (id: string) => {
    secciones.current.get(id)?.scrollIntoView({ behavior: suave() ? 'smooth' : 'auto', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }

  const elegirEscuela = (i: number, desplazar = false) => {
    setEscuela(i)
    history.replaceState(null, '', `#${ESCUELAS[i].id}`)
    const seccion = secciones.current.get('escuelas')
    if (!seccion) return
    // Si la pestaña quedó fuera de la vista (por ejemplo, desde los botones del final), se vuelve arriba.
    if (desplazar || seccion.getBoundingClientRect().top < -200) {
      seccion.scrollIntoView({ behavior: suave() ? 'smooth' : 'auto', block: 'start' })
    }
  }

  return (
    <>
      <EncabezadoSitio actual="/page/Falsas Doctrinas/filosofias-griegas.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <div className="contenedor portada-contenido">
          <p className="portada-lugar">Biblioteca de Alejandría</p>
          <h1 id="titulo-portada">Filosofías griegas y su influencia en la Biblia</h1>
          <p className="portada-lema">
            Un análisis profundo de cómo las principales corrientes filosóficas del mundo helenístico se incorporaron e
            influyeron en la interpretación de las Escrituras y el cristianismo primitivo.
          </p>
          <a
            href="#introduccion"
            className="portada-boton"
            onClick={(e) => {
              e.preventDefault()
              irA('introduccion')
            }}
          >
            Desenrollar el estudio
          </a>
        </div>
      </section>

      <div className="rollos" aria-label="Índice del estudio" role="region">
        <div className="rollos-franja" ref={franja}>
          {ESCUELAS.map((e, i) => {
            const Icono = ICONO[e.id]
            return (
              <a
                key={e.id}
                href={`#${e.id}`}
                aria-current={marcado === e.id ? 'location' : undefined}
                onClick={(ev) => {
                  ev.preventDefault()
                  elegirEscuela(i, true)
                }}
              >
                <Icono aria-hidden />
                {e.nombre}
              </a>
            )
          })}
          {OTROS.map(({ id, texto, Icono }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={marcado === id ? 'location' : undefined}
              onClick={(ev) => {
                ev.preventDefault()
                irA(id)
              }}
            >
              <Icono aria-hidden />
              {texto}
            </a>
          ))}
        </div>
      </div>

      <main>
        <section className="rollo" id="introduccion" data-rollo="introduccion" ref={registrar('introduccion')}>
          <div className="contenedor">
            <div className="rollo-cabecera">
              <span className="rollo-numero">Rollo I</span>
              <h2>Introducción</h2>
            </div>
            <div className="lectura-marcada">
              {INTRODUCCION.map((p, i) => (
                <p key={i}>
                  <Texto texto={p} />
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="rollo" id="escuelas" data-rollo="escuelas" ref={registrar('escuelas')}>
          <div className="contenedor">
            <div className="rollo-cabecera">
              <span className="rollo-numero">Rollo II</span>
              <h2>Las cuatro escuelas</h2>
              <p>Corrientes de pensamiento que dialogaron y, a veces, colisionaron con la revelación bíblica.</p>
            </div>
            <Escuelas elegida={escuela} elegir={(i) => elegirEscuela(i)} />
          </div>
        </section>

        <section className="rollo rollo-hondo" id="cronologia" data-rollo="cronologia" ref={registrar('cronologia')}>
          <div className="contenedor">
            <div className="rollo-cabecera">
              <span className="rollo-numero">Rollo III</span>
              <h2>Cronología de la influencia filosófica</h2>
              <p>Momentos clave en la integración de la filosofía griega en el pensamiento bíblico y cristiano</p>
            </div>
            <Cronologia />
          </div>
        </section>

        <section className="rollo" id="comparativa" data-rollo="comparativa" ref={registrar('comparativa')}>
          <div className="contenedor">
            <div className="rollo-cabecera">
              <span className="rollo-numero">Rollo IV</span>
              <h2>Comparativa de conceptos</h2>
              <p>
                Un análisis de cómo los conceptos filosóficos griegos fueron adoptados y transformados por el
                pensamiento bíblico
              </p>
            </div>
            <Comparativa />
            <blockquote className="verso verso-advertencia">
              <p>{ADVERTENCIA.texto}</p>
              <cite>{ADVERTENCIA.cita}</cite>
            </blockquote>
          </div>
        </section>

        <section
          className="rollo rollo-hondo"
          id="conclusiones"
          data-rollo="conclusiones"
          ref={registrar('conclusiones')}
        >
          <div className="contenedor">
            <div className="rollo-cabecera">
              <span className="rollo-numero">Rollo V</span>
              <h2>Conclusiones</h2>
            </div>
            <div className="lectura-marcada con-inicial">
              {CONCLUSIONES.map((p, i) => (
                <p key={i}>
                  <Texto texto={p} />
                </p>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="pie">
        <div className="contenedor pie-columnas">
          <div className="pie-col">
            <h4>Ministerio EMD</h4>
            <p>
              Ministerio "La Gloria es del Señor", dedicado a la enseñanza de la Palabra de Dios para edificación de la
              Iglesia.
            </p>
            <div className="redes">
              <a
                href="https://www.facebook.com/profile.php?id=61577956191110"
                aria-label="Facebook"
                title="Facebook"
                rel="noopener noreferrer"
                target="_blank"
              >
                <Facebook />
              </a>
              <a
                href="https://www.youtube.com/@lagloriaesdelsenor"
                aria-label="YouTube"
                title="YouTube"
                rel="noopener noreferrer"
                target="_blank"
              >
                <YouTube />
              </a>
              <a
                href="https://www.instagram.com/doxa.kyrios777/"
                aria-label="Instagram"
                title="Instagram"
                rel="noopener noreferrer"
                target="_blank"
              >
                <Instagram />
              </a>
            </div>
          </div>
          <div className="pie-col">
            <h4>Enlaces rápidos</h4>
            <ul>
              {ENLACES.map((e) => (
                <li key={e.href}>
                  <a href={e.href}>{e.texto}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="pie-col">
            <h4>Contacto</h4>
            <ul>
              <li>
                <MapPin aria-hidden /> Dirección del ministerio
              </li>
              <li>
                <Phone aria-hidden /> +1 787-345-6940
              </li>
              <li>
                <Mail aria-hidden /> <Correo />
              </li>
            </ul>
          </div>
          <div className="pie-col">
            <h4>Nota aclaratoria</h4>
            <p>Todos los recursos de esta página son gratuitos y están destinados a la edificación de los creyentes.</p>
          </div>
        </div>
        <p className="pie-derechos">© 2026 Ministerio "La Gloria es del Señor". Todos los derechos reservados.</p>
      </footer>
    </>
  )
}
