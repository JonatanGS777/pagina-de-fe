// Convertido de page/Época de Jesús/estudio-contemporaneo.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
// Rediseño: la constelación del linaje y el buscador de profecías están en sus propios archivos.
import { Constelacion } from './Constelacion'
import type { EstadoEstudio } from './estado'
import { Profecias } from './Profecias'
import { Correo } from '@/compartido/Correo'

export function Contenido({ p }: { p: EstadoEstudio }) {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <svg className="star-svg" viewBox="0 0 400 200" aria-hidden="true">
            <circle cx="60" cy="150" r="1.4" fill="#e8d9a8" opacity="0.7" />
            <circle cx="100" cy="60" r="1.6" fill="#e8d9a8" opacity="0.8" />
            <circle cx="150" cy="110" r="1.8" fill="#e8d9a8" opacity="0.85" />
            <circle cx="200" cy="40" r="2.2" fill="#f5ecc9" opacity="0.95" />
            <circle cx="250" cy="95" r="1.6" fill="#e8d9a8" opacity="0.8" />
            <circle cx="300" cy="55" r="1.4" fill="#e8d9a8" opacity="0.7" />
            <circle cx="340" cy="130" r="1.8" fill="#e8d9a8" opacity="0.85" />
            <path d="M60,150 L100,60 L150,110 L200,40 L250,95 L300,55 L340,130" fill="none" stroke="#6b7aa8" strokeWidth="0.8" opacity="0.55" />
            <circle cx="200" cy="40" r="6" fill="none" stroke="#f5ecc9" strokeWidth="1" opacity="0.6" />
            <circle cx="200" cy="40" r="10" fill="none" stroke="#f5ecc9" strokeWidth="0.6" opacity="0.35" />
            <circle cx="30" cy="30" r="1" fill="#e8d9a8" opacity="0.4" />
            <circle cx="370" cy="20" r="1" fill="#e8d9a8" opacity="0.4" />
            <circle cx="20" cy="100" r="1" fill="#e8d9a8" opacity="0.5" />
            <circle cx="380" cy="170" r="1" fill="#e8d9a8" opacity="0.4" />
            <circle cx="130" cy="20" r="1" fill="#e8d9a8" opacity="0.4" />
          </svg>
          {" "}
          <span className="hero-tag">
            Números 24:17
          </span>
          <h1 className="hero-title">
            El linaje de Cristo
          </h1>
          <p className="hero-subtitle">
            Un estudio contemporáneo de las profecías y su cumplimiento: la constelación mesiánica que atraviesa las Escrituras
          </p>
        </div>
        <button type="button" className="scroll-indicator" onClick={p.irALinea} aria-label="Bajar al linaje">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </section>
      <main>
        <Constelacion />
        <Profecias />
      </main>
      <section className="conclusion-section">
        <div className="conclusion-content">
          <h2 className="conclusion-title">
            La maravilla del plan divino
          </h2>
          <p className="conclusion-text">
            A través de más de 4000 años de historia, Dios orquestó meticulosamente cada detalle para el cumplimiento de sus promesas mesiánicas. El linaje de Cristo no es solo una línea genealógica, sino la constelación que conecta toda la historia redentora, demostrando la fidelidad y soberanía absoluta de Dios.
          </p>
          <a href="https://www.scribd.com/doc/182129634/8740435-Profecias-Cumplidas-Por-Jesus" className="cta-button">
            Continuar estudiando
          </a>
        </div>
      </section>
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-col">
              <h4>
                Ministerio EMD
              </h4>
              <p>
                Ministerio "La Gloria es del Señor", dedicado a la enseñanza de la Palabra de Dios para edificación de la Iglesia.
              </p>
              <div className="social-links">
                <a href="https://www.facebook.com/profile.php?id=61577956191110" title="Facebook">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M22 12a10 10 0 1 0-11.5 9.87v-6.98H7.9V12h2.6V9.8c0-2.6 1.55-4 3.9-4 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v6.98A10 10 0 0 0 22 12Z" />
                  </svg>
                </a>
                {" "}
                <a href="https://www.youtube.com/@lagloriaesdelsenor" title="YouTube">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.94C18.1 5.6 12 5.6 12 5.6s-6.1 0-7.86.46A2.75 2.75 0 0 0 2.2 8a28.6 28.6 0 0 0 0 8 2.75 2.75 0 0 0 1.94 1.94C5.9 18.4 12 18.4 12 18.4s6.1 0 7.86-.46A2.75 2.75 0 0 0 21.8 16a28.6 28.6 0 0 0 0-8ZM10 15.2V8.8l6 3.2Z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/doxa.kyrios777/" title="Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="17.6" cy="6.4" r="1.3" fill="currentColor" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="footer-col">
              <h4>
                Enlaces rápidos
              </h4>
              <ul>
                <li>
                  <a href="/page/Figuras Bíblicas/at-a-nt.html">
                    Figuras bíblicas
                  </a>
                </li>
                <li>
                  <a href="/page/Falsas Doctrinas/falsasdoctrinas.html">
                    Falsas doctrinas
                  </a>
                </li>
                <li>
                  <a href="/page/Estudios Exegéticos/temas-exegeticos.html">
                    Estudios exegéticos
                  </a>
                </li>
                <li>
                  <a href="/page/Tiempo del Fin/introduccion.html">
                    Tiempo del fin
                  </a>
                </li>
                <li>
                  <a href="/page/Época de Jesús/contexto-historico.html">
                    Contexto histórico
                  </a>
                </li>
                <li>
                  <a href="/page/Estudios Bíblicos/doctrina-basica.html">
                    Estudios bíblicos
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>
                Contacto
              </h4>
              <ul>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {" "}Dirección del ministerio
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>
                  {" "}+1 787-345-6940
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  {" "}<Correo />
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>
                Nota aclaratoria
              </h4>
              <ul>
                <li>
                  Todos los recursos de esta página son gratuitos y para la edificación de los creyentes
                </li>
              </ul>
            </div>
          </div>
          <div className="copyright">
            <p>
              © 2026 Ministerio "La Gloria es del Señor". Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
