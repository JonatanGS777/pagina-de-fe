// Convertido de page/Figuras Bíblicas/tabernaculo-figuras.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
// Rediseño: campamento de Números 2, camino del sacerdote en vista lateral y lecturas deslizables.
import { Camino } from './Camino'
import { Campamento } from './Campamento'
import type { EstadoReveal } from './estado'
import { Lecturas } from './Lecturas'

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
      <section className="page-hero grid-bg">
        <div className="hero-photo" />
        <div className="hero-fade" />
        <div className="hero-inner">
          <span className="hero-eyebrow">
            Éxodo, arquitectura portátil y lectura canónica
          </span>
          <h1 className="hero-title">
            El tabernáculo de{" "}
            <em>
              Moisés
            </em>
          </h1>
          <p className="hero-subtitle">
            Un recorrido por la morada portátil de Israel a partir de Éxodo, distinguiendo la descripción bíblica de las decisiones propias de toda reconstrucción visual.
          </p>
          <div className="hero-cta">
            <a href="/page/Figuras Bíblicas/tabernaculo-3d.html" className="btn btn-primary">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
              </svg>
              {" "}Explorar en 3D
            </a>
            {" "}
            <a href="#overview" className="btn btn-secondary">
              Conocer más
            </a>
          </div>
          <div className="dim-strip">
            <div className="dim-item">
              <div className="dim-value">
                100
              </div>
              <div className="dim-label">
                codos de largo del atrio
              </div>
            </div>
            <div className="dim-item">
              <div className="dim-value">
                50
              </div>
              <div className="dim-label">
                codos de ancho del atrio
              </div>
            </div>
            <div className="dim-item">
              <div className="dim-value">
                30
              </div>
              <div className="dim-label">
                codos de largo de la tienda
              </div>
            </div>
            <div className="dim-item">
              <div className="dim-value">
                1
              </div>
              <div className="dim-label">
                entrada al oriente
              </div>
            </div>
          </div>
        </div>
      </section>
      <main className="page-main">
        <section className={`block reveal${p.v.visto('r-0') ? ' visible' : ''}`} id="overview" ref={p.v.observar('r-0')}>
          <div className="section-header">
            <span className="section-index">
              Vista general
            </span>
            <h2 className="section-title">
              Una morada en medio del pueblo
            </h2>
            <div className="section-rule" />
          </div>
          <div className="overview-grid">
            <div className="overview-text">
              <p>
                El Señor pidió a Israel un santuario para habitar en medio de su pueblo y mostró a Moisés un modelo para su construcción. Éxodo 25–31 presenta las instrucciones; Éxodo 35–40 narra su ejecución y culmina con la gloria de Dios llenando la tienda.
              </p>
              <p>
                El atrio rectangular medía 100 por 50 codos. Dentro se levantaba una tienda de 30 por 10 codos, dividida en lugar santo y lugar santísimo. Su diseño portátil acompañó las jornadas de Israel bajo la nube y el fuego.
              </p>
              <p>
                El tabernáculo organizaba el acercamiento a Dios mediante sacrificio, purificación, sacerdocio y presencia. Hebreos lo describe como figura y sombra de realidades celestiales cumplidas en el ministerio de Cristo.
              </p>
              <p className="historical-note">
                <strong>
                  Nota de reconstrucción:
                </strong>
                {" "}Éxodo especifica medidas, materiales y funciones, pero no resuelve toda textura, forma o técnica. Las imágenes y el modelo 3D son ayudas educativas; no pretenden ser reproducciones arqueológicas definitivas.
              </p>
              <a href="/page/Figuras Bíblicas/tabernaculo-3d.html" className="btn btn-secondary" style={{ color: "var(--blueprint)", borderColor: "var(--blueprint)" }}>
                Ver modelo 3D
              </a>
            </div>
            <div className="plate">
              <img src="/page/Figuras Bíblicas/images/tabernacle-hero-bg.webp" alt="Reconstrucción del tabernáculo en el desierto" />
              <div className="plate-cap">
                <span>
                  Vista general
                </span>
                <span>
                  Reconstrucción educativa
                </span>
              </div>
            </div>
          </div>
        </section>
        <Campamento />
        <Camino />
      </main>
      <Lecturas />
      <section className={`related-block reveal${p.v.visto('r-13') ? ' visible' : ''}`} ref={p.v.observar('r-13')}>
        <div className="container">
          <div className="related-inner">
            <div className="related-icon">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3.5 21 14 3" />
                <path d="M20.5 21 10 3" />
                <path d="M15.5 21 12 15l-3.5 6" />
                <path d="M2 21h20" />
              </svg>
            </div>
            <div className="related-text">
              <span className="section-index">
                Su continuidad histórica
              </span>
              <h3 className="related-title">
                El templo de Salomón
              </h3>
              <p>
                Siglos después, el templo retomó y amplió la organización del santuario portátil. Explora su arquitectura, su mobiliario y su lugar dentro de la historia bíblica.
              </p>
            </div>
            <a href="/page/Figuras Bíblicas/templo-figuras.html" className="btn btn-primary">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
              </svg>
              {" "}Conocer el templo
            </a>
          </div>
        </div>
      </section>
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
