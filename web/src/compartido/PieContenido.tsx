import { Mail, MapPin, Phone } from 'lucide-react'
import { Correo } from './Correo'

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

/**
 * Pie de las páginas de contenido: ministerio, enlaces rápidos, contacto y redes.
 * Cada página lo pinta con su CSS (.pie, .pie-columnas, .pie-col, .redes, .pie-derechos).
 */
export function PieContenido() {
  return (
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
  )
}
