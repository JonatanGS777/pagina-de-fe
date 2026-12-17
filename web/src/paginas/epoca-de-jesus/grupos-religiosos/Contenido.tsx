// Convertido de page/Época de Jesús/grupos-religiosos.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
// Rediseño: la mesa del archivista (comparar dos grupos y el eje frente a Roma) está en Mesa.tsx.
import type { EstadoGrupos } from './estado'
import { Mesa } from './Mesa'
import { Correo } from '@/compartido/Correo'

export function Contenido({ p }: { p: EstadoGrupos }) {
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
              Grupos religiosos
            </span>
          </nav>
        </div>
      </div>
      <main className="scholarly-main">
        <div className="container">
          <section className="library-hero">
            <svg className="mosaic-svg" viewBox="0 0 240 200" aria-hidden="true">
              <rect x="20" y="20" width="200" height="150" rx="2" fill="#d9c9a3" stroke="#1c1a16" strokeWidth="1.5" transform="rotate(-2 120 95)" />
              <rect x="30" y="30" width="180" height="130" rx="1" fill="none" stroke="#6b5f4a" strokeWidth="0.6" strokeDasharray="2 3" transform="rotate(-2 120 95)" />
              <line x1="45" y1="60" x2="150" y2="60" stroke="#6b5f4a" strokeWidth="2" opacity="0.5" transform="rotate(-2 120 95)" />
              <line x1="45" y1="75" x2="180" y2="75" stroke="#6b5f4a" strokeWidth="2" opacity="0.4" transform="rotate(-2 120 95)" />
              <line x1="45" y1="90" x2="160" y2="90" stroke="#6b5f4a" strokeWidth="2" opacity="0.4" transform="rotate(-2 120 95)" />
              <line x1="45" y1="105" x2="140" y2="105" stroke="#1c1a16" strokeWidth="6" opacity="0.85" transform="rotate(-2 120 95)" />
              <line x1="45" y1="120" x2="175" y2="120" stroke="#6b5f4a" strokeWidth="2" opacity="0.4" transform="rotate(-2 120 95)" />
              <g transform="rotate(18 175 55)">
                <circle cx="175" cy="55" r="30" fill="none" stroke="#8a2e2e" strokeWidth="3" opacity="0.85" />
                <text x="175" y="51" textAnchor="middle" fontFamily="Special Elite, cursive" fontSize="9" fill="#8a2e2e" opacity="0.9">
                  EXPEDIENTE
                </text>
                <text x="175" y="63" textAnchor="middle" fontFamily="Special Elite, cursive" fontSize="8" fill="#8a2e2e" opacity="0.9">
                  SANEDRÍN
                </text>
              </g>
            </svg>
            {" "}
            <span className="hero-tag">
              Hechos 5:34
            </span>
            <h1 className="main-title">
              Expediente del Sanedrín
            </h1>
            <p className="main-subtitle">
              Un estudio exhaustivo sobre las facciones que definieron el panorama religioso y social en la Palestina del siglo I
            </p>
          </section>
          <Mesa />
          <nav className="manuscript-tabs">
            <button className={`tab-button${p.pestana === 'religious' ? ' active' : ''}`} data-tab="religious" onClick={() => p.elegir('religious')} aria-pressed={p.pestana === 'religious'}>
              Grupos religiosos
            </button>
            <button className={`tab-button${p.pestana === 'social' ? ' active' : ''}`} data-tab="social" onClick={() => p.elegir('social')} aria-pressed={p.pestana === 'social'}>
              Grupos sociales
            </button>
            <button className={`tab-button${p.pestana === 'comparison' ? ' active' : ''}`} data-tab="comparison" onClick={() => p.elegir('comparison')} aria-pressed={p.pestana === 'comparison'}>
              Análisis comparativo
            </button>
          </nav>
          <section className={`manuscript-collection${p.pestana === 'religious' ? ' active' : ''}`} id="religious">
            <div className="codex-grid">
              <article className="group-codex d-red" style={p.v.aparecer('codice-0', 24, 0.6, 0)} ref={p.v.observar('codice-0')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 01
                  </span>
                  {" "}
                  <span className="file-class">
                    VIGILANCIA
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los fariseos
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      פרושים
                    </span>
                    {" "}«Los separados»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los fariseos constituían el grupo religioso más influyente durante el ministerio de Jesús. Originados durante el período macabeo, se caracterizaban por su estricta observancia de la ley oral y escrita, desarrollando un complejo sistema de interpretaciones halájicas.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Características distintivas
                    </h4>
                    <ul>
                      <li>
                        Creencia en la resurrección de los muertos y la vida después de la muerte
                      </li>
                      <li>
                        Aceptación de los ángeles y la providencia divina
                      </li>
                      <li>
                        Desarrollo de la tradición oral (Mishná) como complemento de la Torá
                      </li>
                      <li>
                        Enfoque en la pureza ritual y las regulaciones dietéticas (kashrut)
                      </li>
                      <li>
                        Influencia predominante en las sinagogas locales
                      </li>
                      <li>
                        Origen mayoritariamente de clase media urbana
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Contextualización histórica:
                    </strong>
                    {" "}Según William Barclay, los fariseos representaban aproximadamente 6000 individuos en tiempos de Jesús, pero su influencia superaba ampliamente su número debido a su respeto popular y conocimiento de las Escrituras.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Josefo,{" "}
                    <em>
                      Antigüedades judías
                    </em>
                    {" "}XVIII.1.3; William Barclay,{" "}
                    <em>
                      Jesus as They Saw Him
                    </em>
                  </div>
                </div>
              </article>
              <article className="group-codex d-amber" style={p.v.aparecer('codice-1', 24, 0.6, 0)} ref={p.v.observar('codice-1')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 02
                  </span>
                  {" "}
                  <span className="file-class">
                    COLABORACIONISTA
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M10 18v-7" />
                      <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
                      <path d="M14 18v-7" />
                      <path d="M18 18v-7" />
                      <path d="M3 22h18" />
                      <path d="M6 18v-7" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los saduceos
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      צדוקים
                    </span>
                    {" "}«Los justos»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los saduceos formaban la élite aristocrática y sacerdotal de la sociedad judía. Dominaban el templo de Jerusalén y mantenían una posición pragmática respecto al poder romano, privilegiando la estabilidad política sobre la pureza religiosa.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Características distintivas
                    </h4>
                    <ul>
                      <li>
                        Aceptación únicamente de la Torá escrita, rechazando la tradición oral
                      </li>
                      <li>
                        Negación de la resurrección, ángeles y demonios
                      </li>
                      <li>
                        Control del culto del templo y el sistema sacrificial
                      </li>
                      <li>
                        Colaboración política con las autoridades romanas
                      </li>
                      <li>
                        Origen aristocrático y sacerdotal
                      </li>
                      <li>
                        Filosofía más helenizada que los fariseos
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Observación académica:
                    </strong>
                    {" "}Madiel Nálvaez señala que los saduceos desaparecieron como grupo después de la destrucción del templo en el año 70 d. C., ya que su identidad estaba intrínsecamente ligada al culto sacrificial.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Josefo,{" "}
                    <em>
                      La guerra de los judíos
                    </em>
                    {" "}II.8.14; Madiel Nálvaez,{" "}
                    <em>
                      Jesús en el siglo XXI
                    </em>
                  </div>
                </div>
              </article>
              <article className="group-codex d-bronze" style={p.v.aparecer('codice-2', 24, 0.6, 0)} ref={p.v.observar('codice-2')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 03
                  </span>
                  {" "}
                  <span className="file-class">
                    SEPARATISTA
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 20 9.5 7l3.2 5.8L15 9l6 11H3z" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los esenios
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      אסנים
                    </span>
                    {" "}«Los piadosos»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los esenios representaban una comunidad ascética que se había separado de la corriente principal del judaísmo. Su descubrimiento moderno a través de los rollos del mar Muerto ha revolucionado nuestra comprensión del judaísmo del segundo templo.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Características distintivas
                    </h4>
                    <ul>
                      <li>
                        Vida comunal con propiedad compartida
                      </li>
                      <li>
                        Estricto celibato y pureza ritual
                      </li>
                      <li>
                        Calendario solar alternativo al lunar del templo
                      </li>
                      <li>
                        Expectativas apocalípticas intensas
                      </li>
                      <li>
                        Rechazo del sacerdocio del templo por considerarlo corrupto
                      </li>
                      <li>
                        Prácticas bautismales frecuentes
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Descubrimiento arqueológico:
                    </strong>
                    {" "}Los hallazgos de Qumrán han confirmado las descripciones de Josefo sobre los esenios, proporcionando evidencia textual directa de sus creencias y prácticas.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Josefo,{" "}
                    <em>
                      La guerra de los judíos
                    </em>
                    {" "}II.8.2–13; rollos del mar Muerto (1947–1956)
                  </div>
                </div>
              </article>
              <article className="group-codex d-slate" style={p.v.aparecer('codice-3', 24, 0.6, 0)} ref={p.v.observar('codice-3')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 04
                  </span>
                  {" "}
                  <span className="file-class">
                    RESISTENCIA
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14.5 17.5 3 6V3h3l11.5 11.5" />
                      <path d="M13 19l6-6" />
                      <path d="M16 16l4 4" />
                      <path d="M19 21l2-2" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los zelotes
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      קנאים
                    </span>
                    {" "}«Los celosos»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los zelotes emergieron como un movimiento revolucionario que combinaba fervor religioso con activismo político violento. Su oposición radical al dominio romano los convirtió en los precursores de la gran revuelta judía (66–73 d. C.).
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Características distintivas
                    </h4>
                    <ul>
                      <li>
                        Resistencia armada contra la ocupación romana
                      </li>
                      <li>
                        Rechazo categórico a pagar tributos al César
                      </li>
                      <li>
                        Expectativas mesiánicas político-militares
                      </li>
                      <li>
                        Tácticas de guerrilla y terrorismo urbano
                      </li>
                      <li>
                        Base de apoyo en Galilea y zonas rurales
                      </li>
                      <li>
                        Disposición al martirio por la causa nacional
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Impacto histórico:
                    </strong>
                    {" "}Su activismo condujo directamente a la destrucción del templo y la diáspora judía, alterando permanentemente el curso de la historia judía.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Josefo,{" "}
                    <em>
                      La guerra de los judíos
                    </em>
                    {" "}IV.3.9; R. A. Horsley,{" "}
                    <em>
                      Jesus and the Spiral of Violence
                    </em>
                  </div>
                </div>
              </article>
              <article className="group-codex d-red" style={p.v.aparecer('codice-4', 24, 0.6, 0)} ref={p.v.observar('codice-4')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 05
                  </span>
                  {" "}
                  <span className="file-class">
                    COLABORACIONISTA
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 18h16l-1.2-9-3.8 3-3-6-3 6-3.8-3L4 18z" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los herodianos
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      הורדוסים
                    </span>
                    {" "}«Partidarios de Herodes»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los herodianos constituían un grupo político-religioso que apoyaba la dinastía herodiana y, por extensión, la dominación romana. Su pragmatismo político contrastaba con el idealismo religioso de otros grupos.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Características distintivas
                    </h4>
                    <ul>
                      <li>
                        Lealtad a la familia real herodiana
                      </li>
                      <li>
                        Aceptación del dominio romano como providencial
                      </li>
                      <li>
                        Enfoque en beneficios económicos y políticos
                      </li>
                      <li>
                        Sincretismo religioso con elementos helenísticos
                      </li>
                      <li>
                        Oposición a movimientos mesiánicos desestabilizadores
                      </li>
                      <li>
                        Base urbana en las nuevas ciudades herodianas
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Contexto político:
                    </strong>
                    {" "}Representaban los intereses de la nueva élite surgida bajo el patronazgo herodiano, diferenciándose tanto de la aristocracia sacerdotal tradicional como de los movimientos populares.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Marcos 3:6, 12:13; Mateo 22:16; Bruce J. Malina, "The Social World of Jesus"
                  </div>
                </div>
              </article>
              <article className="group-codex d-amber" style={p.v.aparecer('codice-5', 24, 0.6, 0)} ref={p.v.observar('codice-5')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 06
                  </span>
                  {" "}
                  <span className="file-class">
                    NEUTRAL
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 20 9.5 7l3.2 5.8L15 9l6 11H3z" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los samaritanos
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      שומרונים
                    </span>
                    {" "}«Guardianes del monte»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los samaritanos mantenían una tradición religiosa paralela al judaísmo, centrada en el monte Gerizim. Su relación conflictiva con los judíos de Jerusalén refleja siglos de divisiones étnicas, religiosas y territoriales.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Características distintivas
                    </h4>
                    <ul>
                      <li>
                        Aceptación únicamente del Pentateuco samaritano
                      </li>
                      <li>
                        Monte Gerizim como lugar sagrado de culto
                      </li>
                      <li>
                        Rechazo del templo de Jerusalén y su sacerdocio
                      </li>
                      <li>
                        Expectativas mesiánicas centradas en el Taheb
                      </li>
                      <li>
                        Conservación de tradiciones pre-exílicas
                      </li>
                      <li>
                        Autonomía cultural y religiosa en Samaria
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Significado teológico:
                    </strong>
                    {" "}El encuentro de Jesús con la mujer samaritana (Juan 4) representa un paradigma de la ruptura de barreras étnicas y religiosas en el mensaje evangélico.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Juan 4:1–42; Josefo,{" "}
                    <em>
                      Antigüedades judías
                    </em>
                    {" "}XI.8.6; James D. Purvis,{" "}
                    <em>
                      The Samaritan Pentateuch
                    </em>
                  </div>
                </div>
              </article>
            </div>
          </section>
          <section className={`manuscript-collection${p.pestana === 'social' ? ' active' : ''}`} id="social">
            <div className="codex-grid">
              <article className="group-codex d-red" style={p.v.aparecer('codice-6', 24, 0.6, 0)} ref={p.v.observar('codice-6')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 07
                  </span>
                  {" "}
                  <span className="file-class">
                    VIGILANCIA
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H8" />
                      <path d="M5 4v16a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2H8" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los escribas
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      סופרים
                    </span>
                    {" "}«Los letrados»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los escribas formaban la clase intelectual de la sociedad judía, especializada en el estudio, interpretación y transmisión de las Escrituras. Su influencia trasciende las divisiones sectarias, encontrándose escribas tanto fariseos como saduceos.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Funciones sociales
                    </h4>
                    <ul>
                      <li>
                        Copistas y preservadores de textos sagrados
                      </li>
                      <li>
                        Intérpretes autorizados de la ley (halakha)
                      </li>
                      <li>
                        Maestros en sinagogas y casas de estudio
                      </li>
                      <li>
                        Asesores legales en tribunales religiosos
                      </li>
                      <li>
                        Mediadores entre autoridades y pueblo
                      </li>
                      <li>
                        Custodios de la tradición oral
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Proceso educativo:
                    </strong>
                    {" "}William Barclay describe el riguroso proceso de formación escribal que podía durar décadas, incluida la memorización de toda la Torá y el dominio de técnicas hermenéuticas complejas.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Sirácida 39:1-11; William Barclay, "Jesús tal como lo vieron sus contemporáneos"
                  </div>
                </div>
              </article>
              <article className="group-codex d-amber" style={p.v.aparecer('codice-7', 24, 0.6, 0)} ref={p.v.observar('codice-7')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 08
                  </span>
                  {" "}
                  <span className="file-class">
                    COLABORACIONISTA
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="8" cy="8" r="6" />
                      <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
                      <path d="M7 6h1v4" />
                      <path d="m16.71 13.88.7.71-2.82 2.82" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los publicanos
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      τελῶναι
                    </span>
                    {" "}«Recaudadores de impuestos»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los publicanos ocupaban una posición única en la sociedad palestina: económicamente prósperos pero socialmente despreciados. Su colaboración con el sistema fiscal romano los convertía en parias religiosos y sociales.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Estructura organizacional
                    </h4>
                    <ul>
                      <li>
                        Sistema de arrendamiento de recaudación fiscal
                      </li>
                      <li>
                        Jerarquía desde jefes de publicanos hasta cobradores locales
                      </li>
                      <li>
                        Beneficios económicos significativos pero inestables
                      </li>
                      <li>
                        Exclusión de la comunidad religiosa observante
                      </li>
                      <li>
                        Dependencia de la protección romana
                      </li>
                      <li>
                        Vulnerables a las fluctuaciones políticas
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Transformación evangélica:
                    </strong>
                    {" "}El caso de Zaqueo (Lucas 19) y Leví-Mateo ejemplifica la radical inclusión de marginados sociales en el mensaje de Jesús, desafiando estructuras de exclusión religiosa.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Lucas 19:1-10; Mateo 9:9-13; John R. Donahue, "Tax Collectors and Sinners"
                  </div>
                </div>
              </article>
              <article className="group-codex d-bronze" style={p.v.aparecer('codice-8', 24, 0.6, 0)} ref={p.v.observar('codice-8')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 09
                  </span>
                  {" "}
                  <span className="file-class">
                    NEUTRAL
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.46-3.44 6-7 6-3.56 0-7.56-2.54-8.5-6Z" />
                      <path d="M18 12v.5" />
                      <path d="M16 17.93a9.77 9.77 0 0 1 0-11.86" />
                      <path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los pescadores
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      ἁλιεῖς
                    </span>
                    {" "}«Trabajadores del mar»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los pescadores del mar de Galilea formaban un sector económicamente vital, pero socialmente modesto. Su trabajo los familiarizaba con las costumbres de múltiples culturas que convergían en el lago.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Contexto socioeconómico
                    </h4>
                    <ul>
                      <li>
                        Base económica en cooperativas familiares
                      </li>
                      <li>
                        Conocimiento de rutas comerciales marítimas
                      </li>
                      <li>
                        Contacto con poblaciones gentiles
                      </li>
                      <li>
                        Trabajo dependiente de condiciones naturales
                      </li>
                      <li>
                        Nivel educativo básico pero experiencia práctica
                      </li>
                      <li>
                        Redes sociales interétnicas
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Simbolismo misiológico:
                    </strong>
                    {" "}La elección de pescadores como primeros discípulos simboliza la extensión del evangelio más allá de las élites académicas hacia las clases trabajadoras.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Marcos 1:16–20; K. C. Hanson,{" "}
                    <em>
                      The Galilean Fishing Economy
                    </em>
                  </div>
                </div>
              </article>
              <article className="group-codex d-slate" style={p.v.aparecer('codice-9', 24, 0.6, 0)} ref={p.v.observar('codice-9')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 10
                  </span>
                  {" "}
                  <span className="file-class">
                    NEUTRAL
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m15 12-8.5 8.5a2.12 2.12 0 1 1-3-3L12 9" />
                      <path d="M17.64 15 22 10.64" />
                      <path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los artesanos
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      τέκτονες
                    </span>
                    {" "}«Constructores y fabricantes»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los artesanos constituían la clase media de la sociedad palestina, especializándose en construcción, carpintería, metalurgia y textiles. Su posición económica era estable pero vulnerable a cambios políticos.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Especialidades artesanales
                    </h4>
                    <ul>
                      <li>
                        Carpintería y ebanistería (como José y Jesús)
                      </li>
                      <li>
                        Construcción en piedra para proyectos herodianos
                      </li>
                      <li>
                        Metalurgia y fabricación de herramientas
                      </li>
                      <li>
                        Textiles y curtiduría
                      </li>
                      <li>
                        Alfarería y cerámica
                      </li>
                      <li>
                        Trabajo itinerante según demanda
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Contexto familiar:
                    </strong>
                    {" "}Madiel Nálvaez sugiere que la formación artesanal de Jesús le proporcionó conocimiento directo de las realidades económicas de las clases trabajadoras, influyendo en su ministerio.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Marcos 6:3; Madiel Nálvaez,{" "}
                    <em>
                      Jesús en el siglo XXI
                    </em>
                    ; Richard A. Batey,{" "}
                    <em>
                      Is Not This the Carpenter?
                    </em>
                  </div>
                </div>
              </article>
              <article className="group-codex d-red" style={p.v.aparecer('codice-10', 24, 0.6, 0)} ref={p.v.observar('codice-10')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 11
                  </span>
                  {" "}
                  <span className="file-class">
                    FUERZA OCUPANTE
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Soldados romanos
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      στρατιῶται
                    </span>
                    {" "}«Fuerzas de ocupación»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los soldados romanos representaban el poder imperial en Palestina. Su presencia constante generaba tensiones culturales y religiosas, pero también oportunidades de intercambio cultural.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Estructura militar
                    </h4>
                    <ul>
                      <li>
                        Legionarios de ciudadanía romana
                      </li>
                      <li>
                        Auxiliares reclutados en provincias
                      </li>
                      <li>
                        Veteranos establecidos como colonos
                      </li>
                      <li>
                        Centuriones como élite militar provincial
                      </li>
                      <li>
                        Guarniciones en ciudades estratégicas
                      </li>
                      <li>
                        Funciones policiales y administrativas
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Encuentros evangélicos:
                    </strong>
                    {" "}Los relatos del centurión de Capernaúm (Mateo 8) y Cornelio (Hechos 10) ilustran cómo el evangelio penetró incluso en las estructuras de ocupación romana.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Mateo 8:5–13; Hechos 10:1–48; J. B. Campbell,{" "}
                    <em>
                      The Emperor and the Roman Army
                    </em>
                  </div>
                </div>
              </article>
              <article className="group-codex d-amber" style={p.v.aparecer('codice-11', 24, 0.6, 0)} ref={p.v.observar('codice-11')}>
                <div className="file-tab">
                  <span className="file-num">
                    Expediente 12
                  </span>
                  {" "}
                  <span className="file-class">
                    NEUTRAL
                  </span>
                </div>
                <header className="codex-header">
                  <div className="group-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                      <path d="M4 12a8 8 0 0 1 14-5" />
                      <path d="M20 12a8 8 0 0 1-14 5" />
                    </svg>
                  </div>
                  <h2 className="group-name">
                    Los am ha'aretz
                  </h2>
                  <p className="group-subtitle">
                    <span className="label-tiny">
                      Nombre en clave
                    </span>
                    {" "}
                    <span className="orig-term">
                      עם הארץ
                    </span>
                    {" "}«Pueblo de la tierra»
                  </p>
                </header>
                <div className="codex-content">
                  <span className="label-tiny">
                    Informe
                  </span>
                  <p className="group-description">
                    Los am ha'aretz constituían la mayoría de la población judía: campesinos, pequeños comerciantes y trabajadores que no podían observar todas las minucias de la ley rabínica. Eran despreciados por los grupos religiosos observantes.
                  </p>
                  <div className="characteristics-list">
                    <h4>
                      Características sociales
                    </h4>
                    <ul>
                      <li>
                        Observancia básica de la Torá, pero no de las tradiciones rabínicas
                      </li>
                      <li>
                        Ocupaciones que impedían pureza ritual constante
                      </li>
                      <li>
                        Educación religiosa limitada
                      </li>
                      <li>
                        Receptividad a enseñanzas accesibles
                      </li>
                      <li>
                        Base principal del movimiento de Jesús
                      </li>
                      <li>
                        Menospreciados por la élite religiosa
                      </li>
                    </ul>
                  </div>
                  <div className="historical-note">
                    <span className="label-tiny">
                      Nota del archivista
                    </span>
                    <strong>
                      Relevancia misiológica:
                    </strong>
                    {" "}El ministerio de Jesús se dirigió precisamente a estos «marginados religiosos», ofreciéndoles un camino de santidad accesible sin las barreras impuestas por la élite.
                  </div>
                  <div className="source-reference">
                    <span className="label-tiny">
                      Referencia
                    </span>
                    <strong>
                      Fuentes:
                    </strong>
                    {" "}Juan 7:49; Aharon Oppenheimer,{" "}
                    <em>
                      The 'Am Ha-aretz'
                    </em>
                    ; William Barclay,{" "}
                    <em>
                      Jesus as They Saw Him
                    </em>
                  </div>
                </div>
              </article>
            </div>
          </section>
          <section className={`manuscript-collection${p.pestana === 'comparison' ? ' active' : ''}`} id="comparison">
            <div className="comparison-scroll">
              <h2 className="comparison-title">
                Cuadro comparativo de grupos religiosos
              </h2>
              <div style={{ overflowX: "auto" }}>
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>
                        Grupo
                      </th>
                      <th>
                        Posición teológica
                      </th>
                      <th>
                        Relación con Roma
                      </th>
                      <th>
                        Base social
                      </th>
                      <th>
                        Práctica religiosa
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <strong>
                          Fariseos
                        </strong>
                      </td>
                      <td>
                        Torá escrita + tradición oral
                        <br />
                        Resurrección, ángeles
                      </td>
                      <td>
                        Resistencia pasiva
                        <br />
                        Autonomía bajo ocupación
                      </td>
                      <td>
                        Clase media urbana
                        <br />
                        Comerciantes, artesanos
                      </td>
                      <td>
                        Pureza ritual estricta
                        <br />
                        Sinagoga como centro
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Saduceos
                        </strong>
                      </td>
                      <td>
                        Solo la Torá escrita
                        <br />
                        Sin resurrección ni ángeles
                      </td>
                      <td>
                        Colaboración activa
                        <br />
                        Pragmatismo político
                      </td>
                      <td>
                        Aristocracia sacerdotal
                        <br />
                        Élite terrateniente
                      </td>
                      <td>
                        Culto del templo
                        <br />
                        Sacrificios centrales
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Esenios
                        </strong>
                      </td>
                      <td>
                        Literatura apocalíptica
                        <br />
                        Dualismo cósmico
                      </td>
                      <td>
                        Separación total
                        <br />
                        Aislamiento social
                      </td>
                      <td>
                        Comunidades ascéticas
                        <br />
                        Intelectuales religiosos
                      </td>
                      <td>
                        Purificaciones frecuentes
                        <br />
                        Vida comunitaria
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Zelotes
                        </strong>
                      </td>
                      <td>
                        Torá + nacionalismo
                        <br />
                        Mesianismo político
                      </td>
                      <td>
                        Resistencia armada
                        <br />
                        Guerra santa
                      </td>
                      <td>
                        Campesinos galileos
                        <br />
                        Sectores marginales
                      </td>
                      <td>
                        Observancia tradicional
                        <br />
                        Activismo religioso
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Herodianos
                        </strong>
                      </td>
                      <td>
                        Sincretismo pragmático
                        <br />
                        Helenización moderada
                      </td>
                      <td>
                        Apoyo incondicional
                        <br />
                        Beneficiarios del sistema
                      </td>
                      <td>
                        Nueva élite urbana
                        <br />
                        Funcionarios palaciegos
                      </td>
                      <td>
                        Adaptación cultural
                        <br />
                        Flexibilidad ritual
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Samaritanos
                        </strong>
                      </td>
                      <td>
                        Pentateuco samaritano
                        <br />
                        Monte Gerizim sagrado
                      </td>
                      <td>
                        Autonomía provincial
                        <br />
                        Administración local
                      </td>
                      <td>
                        Agricultores de Samaria
                        <br />
                        Comerciantes regionales
                      </td>
                      <td>
                        Culto alternativo
                        <br />
                        Tradiciones propias
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <button type="button" className={`scholarly-citation${p.revelada ? ' revelada' : ''}`} onClick={p.revelar} aria-pressed={p.revelada}>
              <span className="citation-text">
{p.revelada ? "La diversidad de grupos religiosos en tiempos de Jesús no era una anomalía, sino una respuesta natural a las presiones históricas. Cada grupo desarrolló estrategias específicas de supervivencia cultural, desde la acomodación hasta la resistencia. Esta pluralidad providencial creó el contexto perfecto para un mensaje que trascendiera todas las divisiones sectarias." : <>
                  «El judaísmo del segundo templo era un mosaico complejo de grupos y tendencias. Cada facción representaba una respuesta diferente a los desafíos de mantener la identidad religiosa bajo dominio extranjero, creando un ambiente de pluralidad teológica que contextualizó el ministerio de Jesús».
</>}
              </span>
              <span className="citation-author">
{p.revelada ? 'Reflexión hermenéutica contemporánea' : <>
                  E. P. Sanders,{" "}
                  <em>
                    Judaism: Practice and Belief
                  </em>
</>}
              </span>
            </button>
          </section>
          <section className="manuscript-bibliography">
            <h2 className="bibliography-title">
              Bibliografía académica
            </h2>
            <div className="bibliography-grid">
              <div className="bibliography-entry">
                <div className="book-info">
                  <div className="book-title">
                    Jesús en el siglo XXI
                  </div>
                  <div className="book-author">
                    Madiel Nálvaez
                  </div>
                  <div className="book-details">
                    Editorial Caribe, 2020. Análisis contemporáneo del contexto social y religioso de Jesús, integrando hallazgos arqueológicos recientes.
                  </div>
                </div>
              </div>
              <div className="bibliography-entry">
                <div className="book-info">
                  <div className="book-title">
                    Jesús tal como lo vieron sus contemporáneos
                  </div>
                  <div className="book-author">
                    William Barclay
                  </div>
                  <div className="book-details">
                    Editorial Clie, 1995. Estudio clásico sobre los grupos religiosos y sociales en tiempos de Jesús desde una perspectiva pastoral.
                  </div>
                </div>
              </div>
              <div className="bibliography-entry">
                <div className="book-info">
                  <div className="book-title">
                    Antigüedades judías
                  </div>
                  <div className="book-author">
                    Flavio Josefo
                  </div>
                  <div className="book-details">
                    Siglo I d. C. Fuente histórica primaria sobre los grupos religiosos judíos. Proporciona descripciones detalladas desde una perspectiva contemporánea.
                  </div>
                </div>
              </div>
              <div className="bibliography-entry">
                <div className="book-info">
                  <div className="book-title">
                    Judaism: Practice and Belief, 63 BCE–66 CE
                  </div>
                  <div className="book-author">
                    E. P. Sanders
                  </div>
                  <div className="book-details">
                    Trinity Press International, 1992. Estudio crítico exhaustivo del judaísmo del segundo templo, considerado obra de referencia.
                  </div>
                </div>
              </div>
              <div className="bibliography-entry">
                <div className="book-info">
                  <div className="book-title">
                    The Social World of Jesus and the Gospels
                  </div>
                  <div className="book-author">
                    Bruce J. Malina
                  </div>
                  <div className="book-details">
                    Routledge, 1996. Análisis sociológico de los grupos en la Palestina del siglo I desde perspectivas antropológicas.
                  </div>
                </div>
              </div>
              <div className="bibliography-entry">
                <div className="book-info">
                  <div className="book-title">
                    The Dead Sea Scrolls: A New Translation
                  </div>
                  <div className="book-author">
                    Michael Wise, Martin Abegg Jr.
                  </div>
                  <div className="book-details">
                    HarperSanFrancisco, 2005. Traducción académica de textos esenios que ilumina creencias y prácticas sectarias.
                  </div>
                </div>
              </div>
              <div className="bibliography-entry">
                <div className="book-info">
                  <div className="book-title">
                    Jesus and the Spiral of Violence
                  </div>
                  <div className="book-author">
                    Richard A. Horsley
                  </div>
                  <div className="book-details">
                    Fortress Press, 1993. Análisis del contexto político y los movimientos de resistencia en tiempos de Jesús.
                  </div>
                </div>
              </div>
              <div className="bibliography-entry">
                <div className="book-info">
                  <div className="book-title">
                    The Historical Figure of Jesus
                  </div>
                  <div className="book-author">
                    E. P. Sanders
                  </div>
                  <div className="book-details">
                    Penguin Books, 1995. Biografía histórica de Jesús en su contexto judío del siglo I.
                  </div>
                </div>
              </div>
            </div>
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
