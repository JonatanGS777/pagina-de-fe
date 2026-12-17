// Convertido de page/Figuras Bíblicas/templo-figuras.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
// Rediseño: plano que se recorre (Recorrido, Plano) y lecturas que iluminan el plano (Lecturas).
import { Lecturas } from './Lecturas'
import { Recorrido } from './Recorrido'
import { enMetros } from './datos'
import type { EstadoTemplo } from './estado'

export function Contenido({ p }: { p: EstadoTemplo }) {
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
            Historia, arquitectura y lectura canónica
          </span>
          <h1 className="hero-title">
            El templo de{" "}
            <em>
              Salomón
            </em>
          </h1>
          <p className="hero-subtitle">
            Un recorrido por el primer templo de Jerusalén a partir de los relatos de Reyes y Crónicas, distinguiendo el texto bíblico de la reconstrucción visual.
          </p>
          <div className="hero-cta">
            <a href="/page/Figuras Bíblicas/temple-3d.html" className="btn btn-primary">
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
          <div className="dim-strip" aria-live="polite">
            <div className="dim-item">
              <div className="dim-value">{p.unidad === 'codos' ? 60 : enMetros(60)}</div>
              <div className="dim-label">{p.unidad === 'codos' ? 'codos de largo' : 'de largo'}</div>
            </div>
            <div className="dim-item">
              <div className="dim-value">{p.unidad === 'codos' ? 20 : enMetros(20)}</div>
              <div className="dim-label">{p.unidad === 'codos' ? 'codos de ancho' : 'de ancho'}</div>
            </div>
            <div className="dim-item">
              <div className="dim-value">{p.unidad === 'codos' ? 30 : enMetros(30)}</div>
              <div className="dim-label">{p.unidad === 'codos' ? 'codos de alto' : 'de alto'}</div>
            </div>
            <div className="dim-item">
              <div className="dim-value">
                7
              </div>
              <div className="dim-label">
                años de construcción
              </div>
            </div>
          </div>
          <div className="unidades unidades-hero" role="group" aria-label="Unidades de las medidas">
            <button type="button" aria-pressed={p.unidad === 'codos'} onClick={() => p.cambiarUnidad('codos')}>
              Codos
            </button>
            <button type="button" aria-pressed={p.unidad === 'metros'} onClick={() => p.cambiarUnidad('metros')}>
              Metros
            </button>
          </div>
        </div>
      </section>
      <main className="page-main">
        <section className={`block reveal${p.v.visto('r-0') ? ' visible' : ''}`} id="overview" ref={p.v.observar('r-0')}>
          <div className="section-header">
            <span className="section-index">
              Plano general
            </span>
            <h2 className="section-title">
              Una casa para el nombre del Señor
            </h2>
            <div className="section-rule" />
          </div>
          <div className="overview-grid">
            <div className="overview-text">
              <p>
                Salomón comenzó la construcción en el cuarto año de su reinado y la concluyó siete años después. El edificio principal medía 60 codos de largo, 20 de ancho y 30 de alto; estas medidas no incluyen todos los atrios, cámaras laterales y dependencias del complejo.
              </p>
              <p>
                La piedra preparada, la madera de cedro, las tallas vegetales y el revestimiento de oro comunicaban solemnidad y belleza. Sin embargo, la oración de dedicación reconoce que ningún edificio puede contener al Dios de los cielos.
              </p>
              <p>
                El templo fue el centro del culto de Israel y la casa asociada al nombre del Señor. El Nuevo Testamento retoma ese lenguaje para hablar de Cristo, de la Iglesia y de la presencia de Dios con su pueblo.
              </p>
              <p className="historical-note">
                <strong>
                  Nota de reconstrucción:
                </strong>
                {" "}el texto bíblico ofrece medidas y materiales fundamentales, pero no define todos los detalles del conjunto. Las imágenes y el modelo 3D representan una aproximación visual, no un plano arqueológico definitivo.
              </p>
              <a href="/page/Figuras Bíblicas/temple-3d.html" className="btn btn-secondary" style={{ color: "var(--blueprint)", borderColor: "var(--blueprint)" }}>
                Ver modelo 3D
              </a>
            </div>
            <div className="plate">
              <img src="/page/Figuras Bíblicas/images/temple-overview-plate.webp" alt="Templo de Salomón" />
              <div className="plate-cap">
                <span>
                  Vista general
                </span>
                <span>
                  Reconstrucción aproximada
                </span>
              </div>
            </div>
          </div>
        </section>
        <Recorrido unidad={p.unidad} alCambiarUnidad={p.cambiarUnidad} />
      </main>
      <Lecturas unidad={p.unidad} />
      <section className={`related-block reveal${p.v.visto('r-12') ? ' visible' : ''}`} ref={p.v.observar('r-12')}>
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
                Su precedente
              </span>
              <h3 className="related-title">
                El tabernáculo de Moisés
              </h3>
              <p>
                Antes del templo, la tienda de reunión acompañó a Israel en el desierto. Explora su atrio, sus cámaras y su mobiliario en un estudio 3D independiente.
              </p>
            </div>
            <a href="/page/Figuras Bíblicas/tabernaculo-figuras.html" className="btn btn-primary">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
              </svg>
              {" "}Conocer el tabernáculo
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
