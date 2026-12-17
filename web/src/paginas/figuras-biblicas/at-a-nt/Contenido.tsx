// Convertido de page/Figuras Bíblicas/at-a-nt.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
// Rediseño: estante de 66 libros, puente de arcos y río de la revelación (Confluencia, Rio, Enlaces).
import { Confluencia } from './Confluencia'
import { Enlaces } from './Enlaces'
import { Rio } from './Rio'
import { Correo } from '@/compartido/Correo'

export function Contenido() {
  return (
    <>
      <header className="site-header">
        <a href="/index.html" className="header-logo">
          <img src="/images/EMD.png?v=2" alt="Logo EMD" />
          <div className="header-logo-text">
            Ministerio{" "}
            <span>
              "La Gloria es del Señor"
            </span>
          </div>
        </a>
        <div className="header-badge">
          <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
            <path d="M15 5.764v15" />
            <path d="M9 3.236v15" />
          </svg>
          {" "}Figuras bíblicas
        </div>
      </header>
      <section className="page-hero">
        <div className="hero-split" />
        <svg className="corrientes" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path className="corriente corriente-at" d="M-40,40 C260,80 420,260 560,420 S600,560 600,640" />
          <path className="corriente corriente-nt" d="M1240,40 C940,80 780,260 640,420 S600,560 600,640" />
          <path className="corriente corriente-oro" d="M600,470 L600,640" />
        </svg>
        <div className="hero-inner">
          <span className="hero-tag">
            <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v16" />
              <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
            </svg>
            {" "}Figuras bíblicas
          </span>
          <h1 className="hero-title">
            La Biblia: Antiguo y Nuevo Testamento
          </h1>
          <p className="hero-sub">
            Dos corrientes, una misma revelación: explora los 66 libros de la Escritura, su tipología y la historia de la redención que fluye de Génesis a Apocalipsis.
          </p>
          <nav className="river-nav">
            <a href="#biblioteca" className="orilla-at">
              <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
              {" "}Los 66 libros
            </a>
            {" "}
            <a href="#puente" className="orilla-nt">
              El puente entre testamentos{" "}
              <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </a>
          </nav>
        </div>
      </section>
      <Confluencia />
      <Rio />
      <Enlaces />
      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>
              Ministerio EMD
            </h4>
            <p>
              Ministerio "La Gloria es del Señor", dedicado a la enseñanza de la Palabra de Dios para edificación de la Iglesia.
            </p>
          </div>
          <div className="footer-col">
            <h4>
              Enlaces rápidos
            </h4>
            <ul className="footer-links">
              <li>
                <a href="/index.html">
                  <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m12 19-7-7 7-7" />
                    <path d="M19 12H5" />
                  </svg>
                  {" "}Inicio
                </a>
              </li>
              <li>
                <a href="/page/Falsas Doctrinas/falsasdoctrinas.html">
                  <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 12h-5" />
                    <path d="M15 8h-5" />
                    <path d="M19 17V5a2 2 0 0 0-2-2H4" />
                    <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
                  </svg>
                  {" "}Falsas doctrinas
                </a>
              </li>
              <li>
                <a href="/page/Estudios Exegéticos/temas-exegeticos.html">
                  <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 5v16" />
                    <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
                  </svg>
                  {" "}Estudios exegéticos
                </a>
              </li>
              <li>
                <a href="/page/Tiempo del Fin/introduccion.html">
                  <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  {" "}Tiempo del fin
                </a>
              </li>
              <li>
                <a href="/page/Época de Jesús/estudio-contemporaneo.html">
                  <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 18v-7" />
                    <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
                    <path d="M14 18v-7" />
                    <path d="M18 18v-7" />
                    <path d="M3 22h18" />
                    <path d="M6 18v-7" />
                  </svg>
                  {" "}Época de Jesús
                </a>
              </li>
              <li>
                <a href="/page/Estudios Bíblicos/doctrina-basica.html">
                  <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10.5 3 8 9l4 13 4-13-2.5-6" />
                    <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
                    <path d="M2 9h20" />
                  </svg>
                  {" "}Estudios bíblicos
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>
              Contacto
            </h4>
            <ul className="footer-links">
              <li>
                <a href="mailto:ministeriolagloriaesdelsenor7@gmail.com">
                  <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>
                  {" "}<Correo />
                </a>
              </li>
              <li>
                <a href="tel:+17873456940">
                  <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                  {" "}+1 787-345-6940
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>
              Nota aclaratoria
            </h4>
            <p>
              Todos los recursos de esta página son gratuitos y para la edificación de los creyentes.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          © 2026 Ministerio "La Gloria es del Señor". Antiguo y Nuevo Testamento
        </div>
      </footer>
    </>
  )
}
