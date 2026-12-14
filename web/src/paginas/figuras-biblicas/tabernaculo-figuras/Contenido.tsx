// Convertido de page/Figuras Bíblicas/tabernaculo-figuras.html con web/herramientas/convertir.py.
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
              <img src="/page/Figuras Bíblicas/images/tabernacle-hero-bg.jpg" alt="Reconstrucción del tabernáculo en el desierto" />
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
              Diez elementos principales, descritos primero a partir del texto bíblico y después mediante conexiones canónicas presentadas con prudencia.
            </p>
          </div>
          <div className="component-list">
            <div className={`component reveal${p.v.visto('r-2') ? ' visible' : ''}`} ref={p.v.observar('r-2')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/tabernacle-court-gate-plate.jpg" alt="Reconstrucción del atrio y la puerta oriental del tabernáculo" loading="lazy" />
                <div className="plate-cap">
                  <span>
                    Detalle 01
                  </span>
                  <span>
                    Atrio y acceso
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
                    El atrio y su puerta
                  </h3>
                </div>
                <p className="component-ref">
                  Éxodo 27:9–19; 38:9–20
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    El recinto medía 100 codos de largo por 50 de ancho y estaba cercado con cortinas de lino de 5 codos de alto. Al oriente, una cortina de 20 codos tejida en azul, púrpura, carmesí y lino fino formaba la única entrada, sostenida por cuatro columnas.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    La entrada única ayuda a contemplar la afirmación de Jesús: «Yo soy la puerta» y «nadie viene al Padre sino por mí». La relación es cristológica y temática; Éxodo no asigna un significado independiente a cada color o columna.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=puerta-atrio" className="component-3d-link">
                  Ver la puerta en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-3') ? ' visible' : ''}`} ref={p.v.observar('r-3')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/tabernacle-altar-plate.jpg" alt="Reconstrucción del altar de bronce del tabernáculo" loading="lazy" />
                <div className="plate-cap">
                  <span>
                    Detalle 02
                  </span>
                  <span>
                    Atrio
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
                    El altar del holocausto
                  </h3>
                </div>
                <p className="component-ref">
                  Éxodo 27:1–8 · Levítico 1 · Hebreos 10:1–14
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    Era una estructura cuadrada de madera de acacia revestida de bronce, de 5 × 5 × 3 codos. Tenía cuernos en sus cuatro esquinas, un enrejado de bronce, argollas y varas para transportarlo. Allí se presentaban los sacrificios prescritos.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    Los sacrificios mostraban la gravedad del pecado y la necesidad de expiación. Hebreos contrasta esas ofrendas repetidas con la entrega única y suficiente de Cristo, que perfecciona para siempre a los santificados.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=altar" className="component-3d-link">
                  Ver el altar en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-4') ? ' visible' : ''}`} ref={p.v.observar('r-4')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/tabernacle-basin-plate.jpg" alt="Reconstrucción de la fuente de bronce del tabernáculo" loading="lazy" />
                <div className="plate-cap">
                  <span>
                    Detalle 03
                  </span>
                  <span>
                    Atrio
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
                    La fuente de bronce
                  </h3>
                </div>
                <p className="component-ref">
                  Éxodo 30:17–21; 38:8
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    La fuente y su base eran de bronce y estaban situadas entre el altar y la entrada de la tienda. Aarón y sus hijos debían lavar allí sus manos y pies antes de ministrar. Éxodo no ofrece dimensiones ni una forma decorativa precisa.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    Su función expresa la necesidad de limpieza para el servicio. El Nuevo Testamento habla del lavamiento de la regeneración y de la purificación por la Palabra; esas conexiones son temáticas y no convierten la fuente en una descripción directa del bautismo.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=fuente" className="component-3d-link">
                  Ver la fuente en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-5') ? ' visible' : ''}`} ref={p.v.observar('r-5')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/tabernacle-coverings-plate.jpg" alt="Reconstrucción visual de la tienda y sus cubiertas" loading="lazy" />
                <div className="plate-cap">
                  <span>
                    Detalle 04
                  </span>
                  <span>
                    Estructura portátil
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
                    La tienda y sus cubiertas
                  </h3>
                </div>
                <p className="component-ref">
                  Éxodo 26:1–30; 36:8–34
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    La tienda combinaba cortinas interiores de lino con querubines, una cubierta de pelo de cabra, pieles de carnero teñidas de rojo y una cubierta exterior cuyo material exacto es discutido. Cuarenta y ocho tablas de acacia revestidas de oro descansaban sobre basas de plata.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    El tema central es la presencia de Dios en medio de su pueblo. Juan 1:14 afirma que el Verbo «habitó» entre nosotros usando el lenguaje de poner una tienda. No es necesario convertir cada cubierta o material en un símbolo independiente de Cristo.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=tienda" className="component-3d-link">
                  Ver la tienda en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-6') ? ' visible' : ''}`} ref={p.v.observar('r-6')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/tabernacle-holy-place-plate.jpg" alt="Reconstrucción orientativa del lugar santo del tabernáculo" loading="lazy" />
                <div className="plate-cap">
                  <span>
                    Detalle 05
                  </span>
                  <span>
                    Vista orientativa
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
                    El lugar santo
                  </h3>
                </div>
                <p className="component-ref">
                  Éxodo 26:33–35 · Hebreos 9:2, 6
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    La primera cámara de la tienda ocupaba 20 × 10 codos. Allí se situaban el candelero al sur, la mesa al norte y el altar del incienso delante del velo. Los sacerdotes entraban regularmente para cumplir su servicio.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    Hebreos usa la disposición del santuario para explicar que el acceso pleno todavía no se había manifestado bajo el primer pacto. La luz, el pan y el incienso preparan temas que el Nuevo Testamento desarrolla en Cristo y en la adoración de su pueblo.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=lugar-santo" className="component-3d-link">
                  Ver el lugar santo en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-7') ? ' visible' : ''}`} ref={p.v.observar('r-7')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/tabernacle-lampstand-plate.jpg" alt="Reconstrucción del candelero de oro de siete lámparas" loading="lazy" />
                <div className="plate-cap">
                  <span>
                    Detalle 06
                  </span>
                  <span>
                    Lugar santo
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
                    El candelero de oro
                  </h3>
                </div>
                <p className="component-ref">
                  Éxodo 25:31–40 · Levítico 24:1–4
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    Fue labrado a martillo de un talento de oro puro. Una caña central y seis brazos sostenían siete lámparas, con copas semejantes a flores de almendro, cálices y flores integrados en una sola pieza.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    Jesús se presenta como la luz del mundo y Apocalipsis emplea candelabros para representar iglesias. Estas conexiones sostienen una lectura sobre testimonio y presencia, pero no asignan un significado oculto a cada copa, cáliz o brazo.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=candelero" className="component-3d-link">
                  Ver el candelero en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-8') ? ' visible' : ''}`} ref={p.v.observar('r-8')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/tabernacle-table-plate.jpg" alt="Reconstrucción de la mesa con doce panes de la Presencia" loading="lazy" />
                <div className="plate-cap">
                  <span>
                    Detalle 07
                  </span>
                  <span>
                    Lugar santo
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
                    La mesa de los panes
                  </h3>
                </div>
                <p className="component-ref">
                  Éxodo 25:23–30 · Levítico 24:5–9
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    La mesa medía 2 × 1 × 1,5 codos y era de acacia revestida de oro. Tenía moldura, reborde, argollas y varas, además de utensilios de oro. Cada sábado se colocaban doce panes en dos grupos de seis delante del Señor.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    El pan expresa provisión, pacto y comunión delante de Dios. Jesús se presenta como el pan de vida que da vida al mundo. El número de panes corresponde a Israel; identificarlo directamente con los apóstoles sería una aplicación posterior.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=mesa" className="component-3d-link">
                  Ver la mesa en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-9') ? ' visible' : ''}`} ref={p.v.observar('r-9')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/tabernacle-incense-altar-plate.jpg" alt="Reconstrucción del altar de oro para el incienso" loading="lazy" />
                <div className="plate-cap">
                  <span>
                    Detalle 08
                  </span>
                  <span>
                    Lugar santo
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
                    El altar del incienso
                  </h3>
                </div>
                <p className="component-ref">
                  Éxodo 30:1–10 · Salmo 141:2 · Apocalipsis 5:8; 8:3–4
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    Este altar de acacia revestida de oro medía 1 × 1 × 2 codos. Tenía cuernos, moldura, argollas y varas. Aarón quemaba incienso aromático cada mañana y cada tarde y, una vez al año, hacía expiación sobre sus cuernos.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    Los Salmos y Apocalipsis relacionan el incienso con las oraciones del pueblo de Dios. Hebreos presenta a Cristo intercediendo siempre por quienes se acercan a Dios por medio de él; oración e intercesión convergen sin confundirse.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=incensario" className="component-3d-link">
                  Ver el altar en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-10') ? ' visible' : ''}`} ref={p.v.observar('r-10')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/tabernacle-veil-plate.jpg" alt="Reconstrucción del velo interior sostenido por cuatro columnas" loading="lazy" />
                <div className="plate-cap">
                  <span>
                    Detalle 09
                  </span>
                  <span>
                    Umbral interior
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
                    El velo
                  </h3>
                </div>
                <p className="component-ref">
                  Éxodo 26:31–33 · Mateo 27:50–51 · Hebreos 10:19–22
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    La cortina de azul, púrpura, carmesí y lino fino llevaba querubines bordados. Colgaba de ganchos de oro sobre cuatro columnas de acacia revestidas de oro, asentadas en basas de plata, y separaba los dos espacios de la tienda.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    El velo hacía visible la separación del lugar santísimo. Su rasgadura al morir Jesús y la enseñanza de Hebreos anuncian un camino nuevo y vivo a la presencia de Dios por medio de la obra de Cristo.
                  </p>
                </div>
                <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=velo" className="component-3d-link">
                  Ver el velo en 3D{" "}
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className={`component reveal${p.v.visto('r-11') ? ' visible' : ''}`} ref={p.v.observar('r-11')}>
              <div className="component-media plate">
                <img src="/page/Figuras Bíblicas/images/tabernacle-ark-plate.jpg" alt="Reconstrucción del arca del pacto y el propiciatorio" loading="lazy" />
                <div className="plate-cap">
                  <span>
                    Detalle 10
                  </span>
                  <span>
                    Lugar santísimo
                  </span>
                </div>
              </div>
              <div className="component-body">
                <div className="component-head">
                  <span className="component-num mono">
                    10
                  </span>
                  <div className="component-icon">
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 9h18" />
                      <path d="M5 9v10h14V9" />
                      <path d="M8 5c1.2-2 2.6-2 4 0 1.4-2 2.8-2 4 0" />
                      <path d="M2 19h20" />
                    </svg>
                  </div>
                  <h3 className="component-title">
                    El arca y el propiciatorio
                  </h3>
                </div>
                <p className="component-ref">
                  Éxodo 25:10–22; 26:33–34 · Levítico 16 · Hebreos 9:3–5
                </p>
                <div className="component-desc">
                  <h4>
                    Descripción
                  </h4>
                  <p>
                    El arca era un cofre de acacia revestido de oro, de 2,5 × 1,5 × 1,5 codos, con argollas y varas. El propiciatorio de oro puro llevaba dos querubines que extendían sus alas sobre la cubierta. Allí Dios prometió encontrarse con Moisés.
                  </p>
                </div>
                <div className="component-sym">
                  <h4>
                    Lectura canónica
                  </h4>
                  <p>
                    El sumo sacerdote entraba una vez al año con sangre para hacer expiación. Hebreos dirige esa escena al ministerio definitivo de Cristo, y Romanos 3:25 emplea lenguaje de expiación relacionado con el lugar de misericordia.
                  </p>
                </div>
                <div className="component-links">
                  <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=arca" className="component-3d-link">
                    Ver el arca en 3D{" "}
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                  {" "}
                  <a href="/page/Figuras Bíblicas/tabernaculo-3d.html?part=propiciatorio" className="component-3d-link">
                    Ver el propiciatorio{" "}
                    <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <section className={`symbolism-block grid-bg reveal${p.v.visto('r-12') ? ' visible' : ''}`} id="symbolism" ref={p.v.observar('r-12')}>
        <div className="symbolism-inner">
          <span className="section-index">
            Lectura canónica
          </span>
          <h2 className="section-title">
            De la tienda terrenal a Cristo
          </h2>
          <div className="section-rule" />
          <p className="symbolism-lead">
            Hebreos interpreta el santuario y su servicio como figura y sombra de realidades cumplidas en Cristo. Esa guía permite una lectura cristológica sólida sin convertir cada material, medida o color en un código oculto.
          </p>
          <div className="typology-grid">
            <article className="typology-card">
              <span>
                01 · Modelo
              </span>
              <h3>
                Figura y sombra
              </h3>
              <p>
                El santuario terrenal fue levantado según un modelo mostrado a Moisés. Hebreos lo presenta como copia y sombra que orienta hacia el santuario verdadero y el ministerio superior de Cristo.
              </p>
              <p className="scripture-ref">
                Éxodo 25:9, 40 · Hebreos 8:1–5; 9:23–24
              </p>
            </article>
            <article className="typology-card">
              <span>
                02 · Presencia
              </span>
              <h3>
                Dios con nosotros
              </h3>
              <p>
                El propósito del tabernáculo era la presencia de Dios en medio de Israel. Juan anuncia que el Verbo se hizo carne y puso su morada entre nosotros.
              </p>
              <p className="scripture-ref">
                Éxodo 25:8 · Juan 1:14
              </p>
            </article>
            <article className="typology-card">
              <span>
                03 · Sacrificio
              </span>
              <h3>
                Una ofrenda suficiente
              </h3>
              <p>
                Los sacrificios repetidos no podían perfeccionar definitivamente la conciencia. Cristo entró una vez para siempre y obtuvo redención eterna mediante su propia sangre.
              </p>
              <p className="scripture-ref">
                Hebreos 9:11–14 · 10:10–14
              </p>
            </article>
            <article className="typology-card">
              <span>
                04 · Sacerdocio
              </span>
              <h3>
                Acceso confiado
              </h3>
              <p>
                Jesús es el gran sumo sacerdote que atravesó los cielos. Por su sangre, los creyentes reciben libertad para acercarse al trono de la gracia y entrar por el camino nuevo y vivo.
              </p>
              <p className="scripture-ref">
                Hebreos 4:14–16 · 10:19–22
              </p>
            </article>
            <article className="typology-card">
              <span>
                05 · Servicio
              </span>
              <h3>
                Luz, pan y oración
              </h3>
              <p>
                El mobiliario del lugar santo reúne temas que el Nuevo Testamento desarrolla: Cristo como luz y pan de vida, y el incienso como imagen de las oraciones del pueblo de Dios.
              </p>
              <p className="scripture-ref">
                Juan 6:35; 8:12 · Apocalipsis 5:8
              </p>
            </article>
            <article className="typology-card">
              <span>
                06 · Consumación
              </span>
              <h3>
                La morada definitiva
              </h3>
              <p>
                La historia culmina cuando la morada de Dios está con la humanidad redimida. Ya no hay santuario separado: el Señor y el Cordero son su templo.
              </p>
              <p className="scripture-ref">
                Apocalipsis 21:3, 22–23
              </p>
            </article>
          </div>
          <p className="method-note">
            <strong>
              Criterio de interpretación:
            </strong>
            {" "}se priorizan las relaciones que la propia Escritura establece, especialmente en Hebreos 8–10. Otras aplicaciones pueden servir para la enseñanza, pero deben reconocerse como analogías devocionales y no como significados secretos obligatorios.
          </p>
          <a href="/page/Figuras Bíblicas/tabernaculo-3d.html" className="btn btn-primary">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
            </svg>
            {" "}Explorar en 3D
          </a>
        </div>
      </section>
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
