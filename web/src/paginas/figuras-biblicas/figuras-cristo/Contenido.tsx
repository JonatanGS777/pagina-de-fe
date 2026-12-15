// Convertido de page/Figuras Bíblicas/figuras-cristo.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
// Rediseño: galería de sombra y luz (Galeria) y el juego «¿Qué figura es?» (Juego).
import type { EstadoReveal } from '@/compartido/useReveal'
import { Galeria } from './Galeria'
import { Juego } from './Juego'

export function Contenido({ p }: { p: EstadoReveal }) {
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
          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
            <path d="M15 5.764v15" />
            <path d="M9 3.236v15" />
          </svg>
          {" "}Figuras bíblicas
        </div>
      </header>
      <section className="page-hero">
        <div className="hero-inner">
          <span className="hero-eyebrow">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
              <path d="M15 5.764v15" />
              <path d="M9 3.236v15" />
            </svg>
            {" "}Tipología del Antiguo Testamento
          </span>
          <h1 className="hero-title">
            Figuras de{" "}
            <em>
              Cristo
            </em>
            {" "}en el Antiguo Testamento
          </h1>
          <div className="hero-rule" />
          <p className="hero-subtitle">
            Personajes, animales, plantas y elementos de la creación que el Antiguo Testamento usa para anunciar al Mesías, miles de años antes de su venida.
          </p>
        </div>
      </section>
      <main className="page-main">
        <div className={`intro reveal${p.v.visto('r-0') ? ' visible' : ''}`} ref={p.v.observar('r-0')}>
          <span className="intro-label">
            Sombra de los bienes venideros
          </span>
          <h2 className="intro-title">
            Jesucristo prefigurado
          </h2>
          <div className="intro-rule" />
          <p>
            El Antiguo Testamento está lleno de símbolos, tipos y figuras que apuntan hacia Jesucristo. Esta tipología bíblica revela el plan divino en el que cada detalle de la creación y de la historia de Israel anunciaba al Mesías venidero.
          </p>
        </div>
        <Galeria />
        <Juego />
      </main>
      <footer className="site-footer">
        <p className="footer-copy">
          © 2026{" "}
          <span>
            Ministerio "La Gloria es del Señor"
          </span>
          {" "}&nbsp;·&nbsp; Todos los recursos son gratuitos para la edificación de los creyentes.
        </p>
      </footer>
    </>
  )
}
