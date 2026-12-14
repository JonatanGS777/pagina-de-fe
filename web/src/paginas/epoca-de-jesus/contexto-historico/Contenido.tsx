// Convertido de page/Época de Jesús/contexto-historico.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
import type { EstadoContexto } from './estado'

export function Contenido({ p }: { p: EstadoContexto }) {
  return (
    <>
      <div className="breadcrumb">
        <div className="container">
          <nav className="breadcrumb-nav">
            <a href="/index.html">
              Inicio
            </a>
            {" "}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
            {" "}
            <a href="/page/Época de Jesús/estudio-contemporaneo.html">
              Época de Jesús
            </a>
            {" "}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
            {" "}
            <span>
              Contexto histórico
            </span>
          </nav>
        </div>
      </div>
      <main className="main-content">
        <div className="container">
          <section className="page-hero">
            <svg className="route-svg" viewBox="0 0 460 200" aria-hidden="true">
              <path d="M60,150 Q140,60 230,90 T400,50" fill="none" stroke="#9c7a3f" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" opacity="0.8" />
              <circle cx="60" cy="150" r="5" fill="#a3492e" stroke="#e8dcc0" strokeWidth="1.5" />
              <circle cx="150" cy="95" r="4" fill="#9c7a3f" stroke="#e8dcc0" strokeWidth="1.5" />
              <circle cx="230" cy="90" r="5" fill="#a3492e" stroke="#e8dcc0" strokeWidth="1.5" />
              <circle cx="310" cy="65" r="4" fill="#9c7a3f" stroke="#e8dcc0" strokeWidth="1.5" />
              <circle cx="400" cy="50" r="5" fill="#a3492e" stroke="#e8dcc0" strokeWidth="1.5" />
              <text x="60" y="172" textAnchor="middle" fontFamily="Vesper Libre, serif" fontSize="11" fill="#e8dcc0" opacity="0.85">
                Judea
              </text>
              <text x="230" y="112" textAnchor="middle" fontFamily="Vesper Libre, serif" fontSize="11" fill="#e8dcc0" opacity="0.85">
                Samaria
              </text>
              <text x="400" y="35" textAnchor="middle" fontFamily="Vesper Libre, serif" fontSize="11" fill="#e8dcc0" opacity="0.85">
                Galilea
              </text>
              <circle cx="230" cy="30" r="12" fill="none" stroke="#9c7a3f" strokeWidth="1" />
              <path d="M230,22 L230,38 M222,30 L238,30" stroke="#9c7a3f" strokeWidth="1" />
            </svg>
            {" "}
            <span className="hero-tag">
              Lucas 2:1
            </span>
            <h1 className="page-title">
              Contexto histórico: atlas romano
            </h1>
            <p className="page-subtitle">
              Un viaje a través del tiempo para comprender el mundo en el que vivió y ministró nuestro Señor Jesucristo
            </p>
          </section>
          <section className="historical-timeline">
            <div className="timeline-title">
              <h2>
                Cronología de la época
              </h2>
              <p>
                Eventos clave que marcaron el contexto histórico de Jesús
              </p>
            </div>
            <div className="timeline-container">
              <div className="timeline-item">
                <div className="timeline-year">
                  63 a. C.
                </div>
                <div className="timeline-card">
                  <div className="timeline-event">
                    <h3>
                      Conquista romana de Jerusalén
                    </h3>
                    <p>
                      Pompeyo el Grande conquista Jerusalén, estableciendo el dominio romano sobre Palestina. Este evento marca el fin de la independencia judía y el comienzo de la ocupación romana que duraría durante la vida de Jesús.
                    </p>
                    <p className="timeline-source">
                      Fuente: Josefo,{" "}
                      <em>
                        Antigüedades judías
                      </em>
                      {" "}XIV, 4.4
                    </p>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">
                  37 a. C.
                </div>
                <div className="timeline-card">
                  <div className="timeline-event">
                    <h3>
                      Herodes el Grande, rey de Judea
                    </h3>
                    <p>
                      Herodes el Grande es nombrado rey de Judea por el Senado romano. Su reinado, caracterizado por grandes proyectos de construcción, entre ellos la renovación del templo, establece el marco político en el que nacería Jesús.
                    </p>
                    <p className="timeline-source">
                      Fuente: William Barclay,{" "}
                      <em>
                        Jesús tal como lo vieron sus contemporáneos
                      </em>
                    </p>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">
                  20–19 a. C.
                </div>
                <div className="timeline-card">
                  <div className="timeline-event">
                    <h3>
                      Reconstrucción del templo
                    </h3>
                    <p>
                      Herodes inicia la reconstrucción del segundo templo, convirtiéndolo en una de las maravillas arquitectónicas del mundo antiguo. Este templo sería el centro de la vida religiosa durante el ministerio de Jesús.
                    </p>
                    <p className="timeline-source">
                      Fuente: Madiel Nálvaez,{" "}
                      <em>
                        Jesús en el siglo XXI
                      </em>
                    </p>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">
                  6–4 a. C.
                </div>
                <div className="timeline-card">
                  <div className="timeline-event">
                    <h3>
                      Nacimiento de Jesús
                    </h3>
                    <p>
                      Durante los últimos años del reinado de Herodes el Grande, nace Jesús de Nazaret en Belén. El contexto político, religioso y social de esta época influirá profundamente en su ministerio terrenal.
                    </p>
                    <p className="timeline-source">
                      Fuente: Mateo 2:1; Lucas 2:1-7
                    </p>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">
                  4 a. C.
                </div>
                <div className="timeline-card">
                  <div className="timeline-event">
                    <h3>
                      Muerte de Herodes y división del reino
                    </h3>
                    <p>
                      La muerte de Herodes el Grande resulta en la división de su reino entre sus hijos: Arquelao, Herodes Antipas y Felipe. Esta fragmentación política caracterizará la Palestina del tiempo de Jesús.
                    </p>
                    <p className="timeline-source">
                      Fuente: Josefo,{" "}
                      <em>
                        La guerra de los judíos
                      </em>
                      {" "}I, 33.8
                    </p>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">
                  6 d. C.
                </div>
                <div className="timeline-card">
                  <div className="timeline-event">
                    <h3>
                      Judea se convierte en provincia romana
                    </h3>
                    <p>
                      Arquelao es depuesto y Judea pasa a ser administrada directamente por prefectos romanos. Esto intensifica las tensiones políticas y religiosas que caracterizarían el ministerio de Jesús.
                    </p>
                    <p className="timeline-source">
                      Fuente: N. T. Wright,{" "}
                      <em>
                        Christian Origins and the Question of God
                      </em>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="context-sections">
            <div className="context-scroll">
              <div className="scroll-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
                </svg>
              </div>
              <h2 className="scroll-title">
                Contexto político
              </h2>
              <div className="scroll-content">
                <h4>
                  El Imperio romano
                </h4>
                <p>
                  Palestina en tiempos de Jesús estaba bajo el dominio del Imperio romano, que había establecido la{" "}
                  <em>
                    Pax Romana
                  </em>
                  . Este período de relativa paz permitió el florecimiento del comercio y la construcción de infraestructuras como acueductos y caminos.
                </p>
                <h4>
                  Estructura administrativa
                </h4>
                <ul>
                  <li>
                    <strong>
                      Prefectos romanos:
                    </strong>
                    {" "}administraban Judea y Samaria directamente
                  </li>
                  <li>
                    <strong>
                      Tetrarcas:
                    </strong>
                    {" "}Herodes Antipas (Galilea y Perea) y Felipe (territorios del norte)
                  </li>
                  <li>
                    <strong>
                      Sumo sacerdote:
                    </strong>
                    {" "}líder religioso bajo supervisión romana
                  </li>
                  <li>
                    <strong>
                      Sanedrín:
                    </strong>
                    {" "}consejo judío con autoridad limitada
                  </li>
                </ul>
                <h4>
                  Tensiones políticas
                </h4>
                <p>
                  Las tensiones entre los ocupantes romanos y la población judía eran constantes. Los zelotes promovían la resistencia armada, mientras que otros grupos buscaban acomodarse al dominio romano.
                </p>
              </div>
            </div>
            <div className="context-scroll">
              <div className="scroll-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 18v-7" />
                  <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
                  <path d="M14 18v-7" />
                  <path d="M18 18v-7" />
                  <path d="M3 22h18" />
                  <path d="M6 18v-7" />
                </svg>
              </div>
              <h2 className="scroll-title">
                Contexto religioso
              </h2>
              <div className="scroll-content">
                <h4>
                  Grupos religiosos principales
                </h4>
                <ul>
                  <li>
                    <strong>
                      Fariseos:
                    </strong>
                    {" "}maestros de la ley, enfoque en la pureza ritual y tradiciones orales
                  </li>
                  <li>
                    <strong>
                      Saduceos:
                    </strong>
                    {" "}aristocracia sacerdotal, colaboradores con Roma
                  </li>
                  <li>
                    <strong>
                      Esenios:
                    </strong>
                    {" "}comunidad separatista, vida ascética en el desierto
                  </li>
                  <li>
                    <strong>
                      Zelotes:
                    </strong>
                    {" "}revolucionarios que buscaban expulsar a los romanos
                  </li>
                </ul>
                <h4>
                  Prácticas religiosas
                </h4>
                <p>
                  El templo de Jerusalén era el centro de la vida religiosa judía. Los sacrificios diarios, las peregrinaciones en las fiestas principales y el sistema de purificación ritual dominaban la práctica religiosa.
                </p>
                <h4>
                  Expectativas mesiánicas
                </h4>
                <p>
                  Existía una intensa expectativa mesiánica. Muchos judíos esperaban un Mesías político que libraría al pueblo del yugo romano y restauraría el reino davídico.
                </p>
              </div>
            </div>
            <div className="context-scroll">
              <div className="scroll-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="8" cy="8" r="6" />
                  <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
                  <path d="M7 6h1v4" />
                  <path d="m16.71 13.88.7.71-2.82 2.82" />
                </svg>
              </div>
              <h2 className="scroll-title">
                Contexto económico
              </h2>
              <div className="scroll-content">
                <h4>
                  Economía agrícola
                </h4>
                <p>
                  La economía palestina era principalmente agrícola, basada en el cultivo de trigo, cebada, olivos y vides. La pesca en el mar de Galilea también era una actividad económica importante.
                </p>
                <h4>
                  Sistema tributario
                </h4>
                <ul>
                  <li>
                    <strong>
                      Impuestos romanos:
                    </strong>
                    {" "}tributo directo al emperador
                  </li>
                  <li>
                    <strong>
                      Impuestos del templo:
                    </strong>
                    {" "}diezmos y ofrendas religiosas
                  </li>
                  <li>
                    <strong>
                      Aduanas:
                    </strong>
                    {" "}recaudadas por publicanos en las fronteras
                  </li>
                  <li>
                    <strong>
                      Impuestos locales:
                    </strong>
                    {" "}destinados al mantenimiento de las ciudades
                  </li>
                </ul>
                <h4>
                  Comercio y artesanía
                </h4>
                <p>
                  Las ciudades helenísticas como Séforis y Tiberíades eran centros de comercio y artesanía. Los artesanos como José, padre de Jesús, trabajaban principalmente en construcción y carpintería.
                </p>
                <h4>
                  Condiciones sociales
                </h4>
                <p>
                  Existía una marcada estratificación social entre la élite urbana, los pequeños propietarios rurales, los artesanos y los desposeídos. La pobreza era común entre las clases trabajadoras.
                </p>
              </div>
            </div>
            <div className="context-scroll">
              <div className="scroll-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 8 6 6" />
                  <path d="m4 14 6-6 2-3" />
                  <path d="M2 5h12" />
                  <path d="M7 2h1" />
                  <path d="m22 22-5-10-5 10" />
                  <path d="M14 18h6" />
                </svg>
              </div>
              <h2 className="scroll-title">
                Contexto cultural y lingüístico
              </h2>
              <div className="scroll-content">
                <h4>
                  Idiomas de la época
                </h4>
                <ul>
                  <li>
                    <strong>
                      Arameo:
                    </strong>
                    {" "}lengua vernácula del pueblo judío, hablada por Jesús
                  </li>
                  <li>
                    <strong>
                      Hebreo:
                    </strong>
                    {" "}lengua sagrada, usada en la liturgia y en las Escrituras
                  </li>
                  <li>
                    <strong>
                      Griego koiné:
                    </strong>
                    {" "}lengua franca del Imperio romano, del comercio y de la cultura
                  </li>
                  <li>
                    <strong>
                      Latín:
                    </strong>
                    {" "}lengua oficial del Imperio romano
                  </li>
                </ul>
                <h4>
                  Influencias culturales
                </h4>
                <p>
                  La cultura judía palestina del siglo I experimentaba la tensión entre mantener su identidad tradicional y la creciente influencia helenística traída por el dominio macedonio y romano.
                </p>
                <h4>
                  Educación y alfabetización
                </h4>
                <p>
                  Según William Barclay, la educación judía se centraba en las Escrituras. Los niños varones aprendían a leer en las sinagogas, aunque el nivel de alfabetización general era limitado.
                </p>
                <h4>
                  Vida cotidiana
                </h4>
                <p>
                  La vida seguía ritmos establecidos por las estaciones agrícolas y el calendario religioso. Las familias extendidas eran la unidad social básica, y las tradiciones orales preservaban la memoria colectiva.
                </p>
              </div>
            </div>
          </section>
          <div className="ancient-quote" style={p.revelada ? { background: 'rgba(163,73,46,0.1)' } : {}} onClick={p.revelar}>
            <p className="quote-text">
{p.revelada ? "El contexto histórico no es meramente un telón de fondo, sino el escenario mismo donde Dios decidió manifestarse en carne. Cada detalle político, religioso y social del siglo I palestino fue providencialmente preparado para la revelación del Verbo encarnado." : <>
                En aquellos días no había rey en Israel; cada uno hacía lo que bien le parecía. Pero en los días de Jesús, había un rey extranjero, y el pueblo anhelaba al Rey verdadero que habría de venir.
</>}
            </p>
            <p className="quote-author">
{p.revelada ? 'Reflexión teológica' : <>
                Reflexión basada en William Barclay
</>}
            </p>
          </div>
          <section className="interactive-map">
            <h2 className="map-title">
              Geografía de Palestina en tiempos de Jesús
            </h2>
            <p>
              Las regiones y ciudades donde se desarrolló el ministerio de Cristo
            </p>
            <div className="map-grid">
              <div className="location-card">
                <div className="location-name">
                  Judea
                </div>
                <div className="location-description">
                  Región sur de Palestina, centro político y religioso. Incluía Jerusalén con el templo, Belén (lugar de nacimiento de Jesús) y el desierto de Judea.
                </div>
              </div>
              <div className="location-card">
                <div className="location-name">
                  Galilea
                </div>
                <div className="location-description">
                  Región norte donde Jesús creció y desarrolló gran parte de su ministerio. Incluía Nazaret, Capernaúm y el Mar de Galilea (Tiberíades).
                </div>
              </div>
              <div className="location-card">
                <div className="location-name">
                  Samaria
                </div>
                <div className="location-description">
                  Región central habitada por samaritanos, grupo étnico-religioso con tensiones históricas con los judíos. Lugar del encuentro de Jesús con la mujer samaritana.
                </div>
              </div>
              <div className="location-card">
                <div className="location-name">
                  Perea
                </div>
                <div className="location-description">
                  Territorio al este del Jordán, bajo el dominio de Herodes Antipas. Región donde Juan el Bautista desarrolló su ministerio.
                </div>
              </div>
              <div className="location-card">
                <div className="location-name">
                  Decápolis
                </div>
                <div className="location-description">
                  Liga de diez ciudades helenísticas al este y sureste del Mar de Galilea. Representaba la cultura grecorromana en contraste con la tradición judía.
                </div>
              </div>
              <div className="location-card">
                <div className="location-name">
                  Iturea y Traconítida
                </div>
                <div className="location-description">
                  Territorios del norte bajo el dominio de Felipe el Tetrarca. Regiones menos influenciadas por la cultura judía tradicional.
                </div>
              </div>
            </div>
          </section>
          <section className="bibliography">
            <h2>
              Fuentes consultadas
            </h2>
            <ul className="bibliography-list">
              <li className="bibliography-item">
                <div className="book-title">
                  Jesús en el siglo XXI
                </div>
                <div className="book-author">
                  Madiel Nálvaez
                </div>
                <div className="book-details">
                  Editorial Vida Nueva, 2018. Una perspectiva contemporánea sobre el contexto histórico de Jesús.
                </div>
              </li>
              <li className="bibliography-item">
                <div className="book-title">
                  Jesús tal como lo vieron sus contemporáneos
                </div>
                <div className="book-author">
                  William Barclay
                </div>
                <div className="book-details">
                  Editorial Clie, 1992. Análisis del trasfondo social y religioso del ministerio de Jesús.
                </div>
              </li>
              <li className="bibliography-item">
                <div className="book-title">
                  Antigüedades judías
                </div>
                <div className="book-author">
                  Flavio Josefo
                </div>
                <div className="book-details">
                  Siglo I d. C. Fuente histórica primaria sobre la Palestina del siglo I.
                </div>
              </li>
              <li className="bibliography-item">
                <div className="book-title">
                  The New Testament and the People of God
                </div>
                <div className="book-author">
                  N. T. Wright
                </div>
                <div className="book-details">
                  Fortress Press, 1992. Análisis exhaustivo del contexto del Nuevo Testamento.
                </div>
              </li>
              <li className="bibliography-item">
                <div className="book-title">
                  Jesus and Judaism
                </div>
                <div className="book-author">
                  E. P. Sanders
                </div>
                <div className="book-details">
                  Fortress Press, 1985. Estudio crítico de Jesús en su contexto judío.
                </div>
              </li>
              <li className="bibliography-item">
                <div className="book-title">
                  The Historical Figure of Jesus
                </div>
                <div className="book-author">
                  E. P. Sanders
                </div>
                <div className="book-details">
                  Penguin Books, 1993. Perspectiva histórica sobre la figura de Jesús.
                </div>
              </li>
            </ul>
          </section>
        </div>
      </main>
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
                <a href="https://www.youtube.com/@escudrinandoelmisteriodedi6877" title="YouTube">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.94C18.1 5.6 12 5.6 12 5.6s-6.1 0-7.86.46A2.75 2.75 0 0 0 2.2 8a28.6 28.6 0 0 0 0 8 2.75 2.75 0 0 0 1.94 1.94C5.9 18.4 12 18.4 12 18.4s6.1 0 7.86-.46A2.75 2.75 0 0 0 21.8 16a28.6 28.6 0 0 0 0-8ZM10 15.2V8.8l6 3.2Z" />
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
                  <a href="/page/Época de Jesús/estudio-contemporaneo.html">
                    Época de Jesús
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
                  {" "}ministeriolagloriaesdelsenor7@gmail.com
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
