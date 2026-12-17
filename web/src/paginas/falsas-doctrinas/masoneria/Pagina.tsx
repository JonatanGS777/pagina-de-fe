import { useEffect, useState } from 'react'
import { Mail, Map as MapaIcono, MapPin, Phone } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { LEMA, SECCIONES, TITULO } from './contenido'
import { ORDENES } from './texto'
import { Mapa } from './Mapa'
import { Lectura } from './Lectura'
import { Correo } from '@/compartido/Correo'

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

/** La orden elegida se guarda en la dirección (#orden=malta) para poder compartirla. */
function ordenDeLaDireccion() {
  const id = new URLSearchParams(window.location.hash.slice(1)).get('orden')
  return ORDENES.some((o) => o.id === id) ? id : null
}

/** Masonería: el texto íntegro con un mapa de las órdenes y grupos que nombra. */
export function Pagina() {
  const [elegidaId, setElegidaId] = useState<string | null>(ordenDeLaDireccion)
  const [avance, setAvance] = useState(0)
  const [lejosDelMapa, setLejosDelMapa] = useState(false)
  const elegida = ORDENES.find((o) => o.id === elegidaId) ?? null

  const elegir = (id: string | null) => {
    setElegidaId(id)
    const direccion = id ? `#orden=${id}` : window.location.pathname + window.location.search
    window.history.replaceState(null, '', direccion)
  }

  const irA = (ancla: string) => {
    const el = document.getElementById(ancla)
    if (!el) return
    el.scrollIntoView({ behavior: suave() ? 'smooth' : 'auto', block: 'center' })
    el.classList.remove('destello')
    void el.offsetWidth
    el.classList.add('destello')
  }

  // Avance de lectura y botón para volver al mapa en el celular.
  useEffect(() => {
    const medir = () => {
      const alto = document.documentElement.scrollHeight - window.innerHeight
      setAvance(alto > 0 ? window.scrollY / alto : 0)
      const mapa = document.getElementById('mapa')
      setLejosDelMapa(!!mapa && mapa.getBoundingClientRect().bottom < 0)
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
      <div className="avance" style={{ transform: `scaleX(${avance})` }} aria-hidden />
      <EncabezadoSitio actual="/page/Falsas Doctrinas/masoneria.html" />

      <section className="portada" aria-labelledby="titulo-portada">
        <div className="portada-suelo" aria-hidden />
        <div className="portada-texto">
          <p className="portada-seccion">Falsas doctrinas</p>
          <h1 id="titulo-portada">{TITULO}</h1>
          <p className="portada-lema">{LEMA}</p>
          <div className="portada-botones">
            <a href="#lectura" className="boton boton-lleno">
              Empezar a leer
            </a>
            <a href="#mapa" className="boton">
              Ver el mapa de órdenes
            </a>
          </div>
        </div>
      </section>

      {/* div y no nav: las reglas del menú del sitio (nav) lo esconderían en el celular. */}
      <div className="indice" role="navigation" aria-label="Secciones">
        <ol>
          {SECCIONES.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>
                <span className="indice-numero">{s.numero}</span>
                {s.titulo}
              </a>
            </li>
          ))}
        </ol>
      </div>

      <main className="estudio">
        <div id="lectura" className="estudio-lectura">
          <Lectura elegida={elegida} />
        </div>
        <aside id="mapa" className="estudio-mapa" aria-labelledby="titulo-mapa">
          <Mapa elegida={elegida} elegir={elegir} irA={irA} />
        </aside>
      </main>

      <a
        href="#mapa"
        className={`volver-mapa${lejosDelMapa ? ' visible' : ''}`}
        aria-hidden={!lejosDelMapa}
        tabIndex={lejosDelMapa ? 0 : -1}
      >
        <MapaIcono aria-hidden />
        {elegida ? elegida.nombre : 'Mapa de órdenes'}
      </a>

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
