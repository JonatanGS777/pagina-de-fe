// Convertido de page/Figuras Bíblicas/templo-figuras.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
import type { EstadoReveal } from './estado'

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
          <div className="dim-strip">
            <div className="dim-item">
              <div className="dim-value">
                60
              </div>
              <div className="dim-label">
                codos de largo
              </div>
            </div>
            <div className="dim-item">
              <div className="dim-value">
                20
              </div>
              <div className="dim-label">
                codos de ancho
              </div>
            </div>
            <div className="dim-item">
              <div className="dim-value">
                30
              </div>
              <div className="dim-label">
                codos de alto
              </div>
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
              <img src="/page/Figuras Bíblicas/images/temple-overview-plate.jpg" alt="Templo de Salomón" />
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
        <section className={`block reveal${p.v.visto('r-1') ? ' visible' : ''}`} id="structure" ref={p.v.observar('r-1')}>
          <div className="section-header">
            <span className="section-index">
              Ficha técnica
            </span>
            <h2 className="section-title">
              Estructura y componentes
            </h2>
            <div className="section-rule" />
            <p className="section-subtitle">
              Nueve elementos del conjunto, descritos primero a partir del texto bíblico y después mediante conexiones canónicas presentadas con prudencia.
            </p>
          </div>
          <div className="component-list">
            <div className={`component reveal${p.v.visto('r-2') ? ' visible' : ''}`} ref={p.v.observar('r-2')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/atrio.jpg" alt="Reconstrucción visual de los atrios del templo" />
                <div className="plate-cap">
                  <span>
                    Detalle 01
                  </span>
                  <span>
                    Los atrios
                  </span>
                </div>
              </div>
              <div className="component-body">
                <div className="component-head">
                  <span className="component-num mono">
                    01
                  </span>
                  <div className="component-icon">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <circle cx="9" cy="7" r="4" />
                    </svg>
                  </div>
                  <h3 className="component-title">
                    El atrio
                  </h3>
                </div>
                <p className="component-ref">
                  1 Reyes 6:36; 7:12 · 2 Crónicas 4:9
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    Los relatos distinguen un atrio interior, construido con tres hileras de piedra labrada y una de vigas de cedro, y un atrio grande alrededor del conjunto. Allí se encontraban el altar, el Mar de bronce y las fuentes. Sus dimensiones completas no se especifican para el templo de Salomón.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    El atrio sitúa el culto dentro de la vida pública del pueblo: reunión, sacrificio y oración. No existe una equivalencia bíblica explícita entre cada zona del atrio y una etapa espiritual, por lo que esa aplicación debe presentarse como meditación y no como interpretación obligatoria.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/temple-3d.html?part=court-inner" className="component-3d-link">
                  Ver en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-3') ? ' visible' : ''}`} ref={p.v.observar('r-3')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/lugar-santo-plate.jpg" alt="Reconstrucción visual del lugar santo del templo" />
                <div className="plate-cap">
                  <span>
                    Detalle 02
                  </span>
                  <span>
                    Interior
                  </span>
                </div>
              </div>
              <div className="component-body">
                <div className="component-head">
                  <span className="component-num mono">
                    02
                  </span>
                  <div className="component-icon">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                      <path d="M20 2v4" />
                      <path d="M22 4h-4" />
                      <circle cx="4" cy="20" r="2" />
                    </svg>
                  </div>
                  <h3 className="component-title">
                    El lugar santo (Hekal)
                  </h3>
                </div>
                <p className="component-ref">
                  1 Reyes 6:17–18; 7:48–49 · 2 Crónicas 4:7–8
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    La primera cámara interior tenía 40 codos de largo. Sus revestimientos de cedro estaban tallados con flores y frutos, y el interior fue cubierto de oro. Allí estaban el altar de oro, los candelabros y las mesas vinculadas al pan de la Presencia.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    La luz, el pan y el incienso forman temas que el Nuevo Testamento relaciona con Cristo y con la oración del pueblo de Dios. La conexión es temática; el texto no asigna automáticamente un significado independiente a cada medida o adorno.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/temple-3d.html?part=hekal" className="component-3d-link">
                  Ver en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-4') ? ' visible' : ''}`} ref={p.v.observar('r-4')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/lugar-santisimo-plate.jpg" alt="Reconstrucción visual del lugar santísimo del templo" />
                <div className="plate-cap">
                  <span>
                    Detalle 03
                  </span>
                  <span>
                    Interior
                  </span>
                </div>
              </div>
              <div className="component-body">
                <div className="component-head">
                  <span className="component-num mono">
                    03
                  </span>
                  <div className="component-icon">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                    </svg>
                  </div>
                  <h3 className="component-title">
                    El lugar santísimo (Debir)
                  </h3>
                </div>
                <p className="component-ref">
                  1 Reyes 6:16, 20–28 · 2 Crónicas 3:8–14
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    La cámara interior medía 20 codos por lado. Contenía el arca del pacto y dos grandes querubines de madera revestida de oro. Una división de cedro y un velo separaban este espacio del Hekal.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    El acceso restringido expresaba la santidad divina. La rasgadura del velo en la muerte de Jesús y Hebreos 10:19–22 anuncian entrada confiada a Dios por medio de Cristo, nuestro sumo sacerdote.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/temple-3d.html?part=debir" className="component-3d-link">
                  Ver en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-5') ? ' visible' : ''}`} ref={p.v.observar('r-5')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/columnas-plate.jpg" alt="Columnas Jaquín y Boaz" />
                <div className="plate-cap">
                  <span>
                    Detalle 04
                  </span>
                  <span>
                    Exterior
                  </span>
                </div>
              </div>
              <div className="component-body">
                <div className="component-head">
                  <span className="component-num mono">
                    04
                  </span>
                  <div className="component-icon">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M10 18v-7" />
                      <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
                      <path d="M14 18v-7" />
                      <path d="M18 18v-7" />
                      <path d="M3 22h18" />
                      <path d="M6 18v-7" />
                    </svg>
                  </div>
                  <h3 className="component-title">
                    Columnas Jaquín y Boaz
                  </h3>
                </div>
                <p className="component-ref">
                  1 Reyes 7:15–22, 41–42 · 2 Crónicas 3:15–17
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    Dos columnas de bronce se alzaban delante del pórtico. Sus capiteles incluían redes, cadenas, granadas y formas de lirio. La columna del sur fue llamada Jaquín —tradicionalmente, «Él establece»— y la del norte, Boaz —«En él hay fuerza»—.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    Sus nombres permiten contemplar la estabilidad y la fuerza que proceden de Dios. La Escritura no las presenta como un código de «dos pilares de la fe»; esa formulación es una aplicación homilética posterior.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/temple-3d.html?part=pillars" className="component-3d-link">
                  Ver en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-6') ? ' visible' : ''}`} ref={p.v.observar('r-6')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/mar-bronce-plate.jpg" alt="Reconstrucción visual del Mar de bronce" />
                <div className="plate-cap">
                  <span>
                    Detalle 05
                  </span>
                  <span>
                    Exterior
                  </span>
                </div>
              </div>
              <div className="component-body">
                <div className="component-head">
                  <span className="component-num mono">
                    05
                  </span>
                  <div className="component-icon">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8" />
                      <path d="M10 5H8a2 2 0 0 0 0 4h.68" />
                      <path d="M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8" />
                      <path d="M14 5h2a2 2 0 0 1 0 4h-.68" />
                      <path d="M18 22H6" />
                      <path d="M9 2h6" />
                    </svg>
                  </div>
                  <h3 className="component-title">
                    El Mar de bronce
                  </h3>
                </div>
                <p className="component-ref">
                  1 Reyes 7:23–26 · 2 Crónicas 4:2–6
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    La gran pila circular medía 10 codos de diámetro y 5 de alto. Descansaba sobre doce bueyes orientados hacia los cuatro puntos cardinales y servía para el lavamiento de los sacerdotes. Reyes y Crónicas conservan cifras distintas sobre su capacidad.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    Su función subraya la necesidad de limpieza para el servicio sacerdotal. Puede relacionarse temáticamente con la purificación que Dios concede, pero el texto no identifica expresamente los doce bueyes con las doce tribus ni convierte el Mar en una figura directa del bautismo.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/temple-3d.html?part=sea" className="component-3d-link">
                  Ver en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-7') ? ' visible' : ''}`} ref={p.v.observar('r-7')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/altar-holocaustos-plate.jpg" alt="Reconstrucción visual del altar de los holocaustos" />
                <div className="plate-cap">
                  <span>
                    Detalle 06
                  </span>
                  <span>
                    Exterior
                  </span>
                </div>
              </div>
              <div className="component-body">
                <div className="component-head">
                  <span className="component-num mono">
                    06
                  </span>
                  <div className="component-icon">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
                    </svg>
                  </div>
                  <h3 className="component-title">
                    Altar de los holocaustos
                  </h3>
                </div>
                <p className="component-ref">
                  2 Crónicas 4:1 · Hebreos 10:1–14
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    El altar de bronce medía 20 × 20 codos y 10 codos de alto. Crónicas no describe en este pasaje cuernos, rampa ni orientación; esos detalles del modelo son reconstrucciones comparativas y deben reconocerse como tales.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    El sistema sacrificial mostraba la gravedad del pecado y la necesidad de expiación. Hebreos contrasta sus ofrendas repetidas con el sacrificio único y suficiente de Cristo, sin exigir un significado separado para cada detalle arquitectónico.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/temple-3d.html?part=altar" className="component-3d-link">
                  Ver en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-8') ? ' visible' : ''}`} ref={p.v.observar('r-8')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/menora-plate.jpg" alt="Reconstrucción visual de los candelabros de oro" />
                <div className="plate-cap">
                  <span>
                    Detalle 07
                  </span>
                  <span>
                    Interior
                  </span>
                </div>
              </div>
              <div className="component-body">
                <div className="component-head">
                  <span className="component-num mono">
                    07
                  </span>
                  <div className="component-icon">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                      <path d="M9 18h6" />
                      <path d="M10 22h4" />
                    </svg>
                  </div>
                  <h3 className="component-title">
                    Los diez candelabros de oro
                  </h3>
                </div>
                <p className="component-ref">
                  1 Reyes 7:49 · 2 Crónicas 4:7, 20
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    Salomón hizo diez candelabros de oro y los colocó en el Hekal, cinco al sur y cinco al norte. Los relatos del templo no repiten para estas piezas la forma detallada de la menorá del tabernáculo; representarlas con siete brazos es una reconstrucción basada en continuidad cultual.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    La luz del santuario conduce temáticamente a Cristo, quien se presenta como la luz del mundo. La asociación automática de sus brazos con días, iglesias o «manifestaciones del Espíritu» no procede de los relatos de Reyes y Crónicas.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/temple-3d.html?part=menorot" className="component-3d-link">
                  Ver en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-9') ? ' visible' : ''}`} ref={p.v.observar('r-9')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/mesa-pan-plate.jpg" alt="Reconstrucción visual de una mesa para el pan de la Presencia" />
                <div className="plate-cap">
                  <span>
                    Detalle 08
                  </span>
                  <span>
                    Interior
                  </span>
                </div>
              </div>
              <div className="component-body">
                <div className="component-head">
                  <span className="component-num mono">
                    08
                  </span>
                  <div className="component-icon">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
                      <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
                      <path d="M5 21h14" />
                    </svg>
                  </div>
                  <h3 className="component-title">
                    Mesas para el pan de la Presencia
                  </h3>
                </div>
                <p className="component-ref">
                  1 Reyes 7:48 · 2 Crónicas 4:8, 19
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    Reyes menciona «la mesa» de oro sobre la cual estaba el pan de la Presencia, mientras Crónicas habla de diez mesas. Los relatos no atribuyen a las mesas del templo las dimensiones, argollas y varas especificadas para la mesa portátil del tabernáculo.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    El pan expresa la provisión y la comunión pactal de Dios con su pueblo. Juan 6 presenta a Cristo como el pan de vida; relacionar los panes con los apóstoles, en cambio, no es una conexión establecida por el texto.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/temple-3d.html?part=table" className="component-3d-link">
                  Ver en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-10') ? ' visible' : ''}`} ref={p.v.observar('r-10')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/altar-incienso-plate.jpg" alt="Reconstrucción visual del altar del incienso" />
                <div className="plate-cap">
                  <span>
                    Detalle 09
                  </span>
                  <span>
                    Interior
                  </span>
                </div>
              </div>
              <div className="component-body">
                <div className="component-head">
                  <span className="component-num mono">
                    09
                  </span>
                  <div className="component-icon">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
                      <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
                      <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
                    </svg>
                  </div>
                  <h3 className="component-title">
                    Altar del incienso
                  </h3>
                </div>
                <p className="component-ref">
                  1 Reyes 6:20–22; 7:48 · Apocalipsis 5:8; 8:3–4
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    El altar asociado al Debir estaba revestido de oro y formaba parte del mobiliario interior. Reyes no proporciona para este altar las dimensiones, argollas ni varas del altar portátil descrito en Éxodo.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    Apocalipsis relaciona explícitamente el incienso con las oraciones de los santos. Hebreos presenta la intercesión permanente de Cristo; esa verdad debe distinguirse de afirmar que la oración, por sí sola, es el medio de acceso a Dios.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/temple-3d.html?part=incense" className="component-3d-link">
                  Ver en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <section className={`symbolism-block grid-bg reveal${p.v.visto('r-11') ? ' visible' : ''}`} id="symbolism" ref={p.v.observar('r-11')}>
        <div className="symbolism-inner">
          <span className="section-index">
            Lectura canónica
          </span>
          <h2 className="section-title">
            Del edificio a la presencia de Dios
          </h2>
          <div className="section-rule" />
          <p className="symbolism-lead">
            El Nuevo Testamento desarrolla el tema del templo mediante conexiones explícitas. Estas relaciones ofrecen una lectura cristológica sólida sin convertir cada material, medida o adorno en un símbolo independiente.
          </p>
          <div className="typology-grid">
            <article className="typology-card">
              <span>
                01 · Presencia
              </span>
              <h3>
                Dios habita con su pueblo
              </h3>
              <p>
                El templo estaba asociado al nombre del Señor, aunque Salomón confesó que los cielos no pueden contenerlo. La historia bíblica culmina con la morada de Dios entre los redimidos.
              </p>
              <p className="scripture-ref">
                1 Reyes 8:27–30 · Apocalipsis 21:3
              </p>
            </article>
            <article className="typology-card">
              <span>
                02 · Cristo
              </span>
              <h3>
                Jesús, el verdadero templo
              </h3>
              <p>
                Jesús identifica el templo con su propio cuerpo. En su muerte y resurrección, la presencia y el encuentro con Dios se concentran definitivamente en él.
              </p>
              <p className="scripture-ref">
                Juan 2:19–22
              </p>
            </article>
            <article className="typology-card">
              <span>
                03 · Acceso
              </span>
              <h3>
                Un camino abierto
              </h3>
              <p>
                El velo marcaba separación. Su rasgadura y la enseñanza de Hebreos anuncian acceso confiado al Padre por la sangre y el sacerdocio de Cristo.
              </p>
              <p className="scripture-ref">
                Mateo 27:50–51 · Hebreos 10:19–22
              </p>
            </article>
            <article className="typology-card">
              <span>
                04 · Iglesia
              </span>
              <h3>
                Una casa espiritual
              </h3>
              <p>
                Los creyentes, unidos a Cristo, son edificados como morada de Dios por el Espíritu. La santidad y la unidad pertenecen a la identidad del pueblo entero.
              </p>
              <p className="scripture-ref">
                1 Corintios 3:16–17 · Efesios 2:19–22
              </p>
            </article>
            <article className="typology-card">
              <span>
                05 · Vida
              </span>
              <h3>
                El cuerpo como templo
              </h3>
              <p>
                La presencia del Espíritu alcanza la vida corporal del creyente. Por eso la fe cristiana llama a glorificar a Dios también con el cuerpo.
              </p>
              <p className="scripture-ref">
                1 Corintios 6:19–20
              </p>
            </article>
            <article className="typology-card">
              <span>
                06 · Consumación
              </span>
              <h3>
                Una ciudad sin santuario
              </h3>
              <p>
                La nueva Jerusalén no necesita un edificio sagrado: el Señor Dios Todopoderoso y el Cordero son su templo, y su gloria lo llena todo.
              </p>
              <p className="scripture-ref">
                Apocalipsis 21:22–23
              </p>
            </article>
          </div>
          <p className="method-note">
            <strong>
              Criterio de interpretación:
            </strong>
            {" "}se priorizan las relaciones que la propia Escritura establece. Otras aplicaciones pueden ser útiles para la enseñanza, pero deben identificarse como analogías devocionales y no como significados ocultos obligatorios.
          </p>
          <a href="/page/Figuras Bíblicas/temple-3d.html" className="btn btn-primary">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
            </svg>
            {" "}Explorar en 3D
          </a>
        </div>
      </section>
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
