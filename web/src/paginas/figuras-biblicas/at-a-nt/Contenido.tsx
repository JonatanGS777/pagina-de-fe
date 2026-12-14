// Convertido de page/Figuras Bíblicas/at-a-nt.html con web/herramientas/convertir.py.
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
            <a href="#antiguo" className="orilla-at">
              <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
              {" "}Antiguo Testamento
            </a>
            {" "}
            <a href="#nuevo" className="orilla-nt">
              Nuevo Testamento{" "}
              <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </nav>
        </div>
      </section>
      <section className="testament-section testament-section--at" id="antiguo">
        <div className="container">
          <div className={`testament-head reveal${p.v.visto('r-0') ? ' visible' : ''}`} style={{ transitionDelay: '0.0s' }} ref={p.v.observar('r-0')}>
            <span className="testament-eyebrow">
              La corriente de la piedra
            </span>
            <h2>
              El Antiguo Testamento
            </h2>
            <p>
              39 libros escritos principalmente en hebreo y arameo, que abarcan cerca de 4000 años de historia y anticipan la venida del Mesías a través de tipos y profecías.
            </p>
          </div>
          <div className="testament-intro">
            <div className={`intro-card reveal${p.v.visto('r-1') ? ' visible' : ''}`} style={{ transitionDelay: '0.05s' }} ref={p.v.observar('r-1')}>
              <h3>
                Aspectos importantes
              </h3>
              <ul>
                <li>
                  Contiene 39 libros escritos principalmente en hebreo y arameo
                </li>
                <li>
                  Abarca aproximadamente 4000 años de historia
                </li>
                <li>
                  Registra la creación, la caída, el diluvio, el éxodo y el establecimiento de Israel
                </li>
                <li>
                  Contiene la ley, los profetas y los escritos según la tradición judía
                </li>
                <li>
                  Anticipa la venida del Mesías a través de tipos y profecías
                </li>
                <li>
                  Revela el carácter de Dios y su plan redentor
                </li>
              </ul>
            </div>
            <div className={`intro-card reveal${p.v.visto('r-2') ? ' visible' : ''}`} style={{ transitionDelay: '0.1s' }} ref={p.v.observar('r-2')}>
              <h3>
                Conexiones con el NT
              </h3>
              <ul>
                <li>
                  El AT contiene más de 300 profecías cumplidas en Cristo
                </li>
                <li>
                  Establece el sistema sacrificial que prefigura la obra de Cristo
                </li>
                <li>
                  Las festividades judías son tipos de la obra redentora de Cristo
                </li>
                <li>
                  El tabernáculo y el templo simbolizan la presencia de Dios entre su pueblo
                </li>
                <li>
                  Las figuras del AT (como Adán, Melquisedec, David) apuntan a Cristo
                </li>
                <li>
                  Presenta la necesidad de un nuevo pacto que se cumple en el NT
                </li>
              </ul>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-3') ? ' visible' : ''}`} style={{ transitionDelay: '0.15s' }} ref={p.v.observar('r-3')}>
            <div className="category-head">
              <div className="category-icon category-icon--at">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 12h-5" />
                  <path d="M15 8h-5" />
                  <path d="M19 17V5a2 2 0 0 0-2-2H4" />
                  <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  El Pentateuco
                </h3>
                <p className="category-sub">
                  La ley · 5 libros
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Génesis
                </h4>
                <p className="book-subtitle">
                  El libro de los orígenes
                </p>
                <p className="book-desc">
                  Narra la creación, el origen del pecado, los patriarcas y el inicio del pueblo de Israel.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Éxodo
                </h4>
                <p className="book-subtitle">
                  La liberación de Egipto
                </p>
                <p className="book-desc">
                  Relata la liberación de Israel de la esclavitud egipcia, el establecimiento de la ley y la construcción del tabernáculo.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Levítico
                </h4>
                <p className="book-subtitle">
                  El libro del sacerdocio
                </p>
                <p className="book-desc">
                  Contiene las leyes ceremoniales, los sacrificios y las responsabilidades sacerdotales para acercarse a Dios.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Números
                </h4>
                <p className="book-subtitle">
                  El libro del desierto
                </p>
                <p className="book-desc">
                  Describe los 40 años de peregrinación de Israel en el desierto y las experiencias de la comunidad.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Deuteronomio
                </h4>
                <p className="book-subtitle">
                  La segunda ley
                </p>
                <p className="book-desc">
                  Recapitula la ley para la nueva generación antes de entrar a la tierra prometida, enfatizando la obediencia.
                </p>
              </article>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-4') ? ' visible' : ''}`} style={{ transitionDelay: '0.2s' }} ref={p.v.observar('r-4')}>
            <div className="category-head">
              <div className="category-icon category-icon--at">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
                  <line x1="13" x2="19" y1="19" y2="13" />
                  <line x1="16" x2="20" y1="16" y2="20" />
                  <line x1="19" x2="21" y1="21" y2="19" />
                  <polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5" />
                  <line x1="5" x2="9" y1="14" y2="18" />
                  <line x1="7" x2="4" y1="17" y2="20" />
                  <line x1="3" x2="5" y1="19" y2="21" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  Libros históricos
                </h3>
                <p className="category-sub">
                  Conquista y monarquía · 12 libros
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Josué
                </h4>
                <p className="book-subtitle">
                  La conquista de Canaán
                </p>
                <p className="book-desc">
                  Narra la conquista de la tierra prometida bajo el liderazgo de Josué, sucesor de Moisés.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Jueces
                </h4>
                <p className="book-subtitle">
                  Ciclos de apostasía
                </p>
                <p className="book-desc">
                  Relata el período de los jueces, marcado por ciclos de apostasía, opresión, clamor y liberación.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Rut
                </h4>
                <p className="book-subtitle">
                  La redención moabita
                </p>
                <p className="book-desc">
                  Historia de redención de una mujer extranjera que se convierte en antepasado del rey David y de Cristo.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  1 Samuel
                </h4>
                <p className="book-subtitle">
                  Transición a la monarquía
                </p>
                <p className="book-desc">
                  Narra la transición de los jueces a la monarquía bajo Samuel, Saúl y los inicios de David.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  2 Samuel
                </h4>
                <p className="book-subtitle">
                  El reinado de David
                </p>
                <p className="book-desc">
                  Relata el reinado del rey David, sus victorias, pecados y el establecimiento del pacto davídico.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  1 Reyes
                </h4>
                <p className="book-subtitle">
                  Salomón y la división
                </p>
                <p className="book-desc">
                  Narra el reinado de Salomón, la construcción del templo y la división del reino.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  2 Reyes
                </h4>
                <p className="book-subtitle">
                  Caída de los reinos
                </p>
                <p className="book-desc">
                  Relata la historia de los reinos divididos hasta el exilio de Israel y Judá.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  1 Crónicas
                </h4>
                <p className="book-subtitle">
                  Historia de David
                </p>
                <p className="book-desc">
                  Registra la genealogía desde Adán y la historia del reinado de David desde una perspectiva sacerdotal.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  2 Crónicas
                </h4>
                <p className="book-subtitle">
                  Historia de Judá
                </p>
                <p className="book-desc">
                  Relata la historia de los reyes de Judá desde Salomón hasta el exilio, enfatizando aspectos espirituales.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Esdras
                </h4>
                <p className="book-subtitle">
                  El retorno del exilio
                </p>
                <p className="book-desc">
                  Narra el regreso de los judíos del exilio babilónico y la reconstrucción del templo.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Nehemías
                </h4>
                <p className="book-subtitle">
                  La reconstrucción
                </p>
                <p className="book-desc">
                  Relata la reconstrucción de los muros de Jerusalén y la renovación del pacto bajo Nehemías.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Ester
                </h4>
                <p className="book-subtitle">
                  Providencia divina
                </p>
                <p className="book-desc">
                  Narra cómo Dios usó a Ester para salvar a los judíos de la aniquilación en el Imperio persa.
                </p>
              </article>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-5') ? ' visible' : ''}`} style={{ transitionDelay: '0.0s' }} ref={p.v.observar('r-5')}>
            <div className="category-head">
              <div className="category-icon category-icon--at">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  Libros poéticos y sapienciales
                </h3>
                <p className="category-sub">
                  Sabiduría y adoración · 5 libros
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Job
                </h4>
                <p className="book-subtitle">
                  El problema del sufrimiento
                </p>
                <p className="book-desc">
                  Aborda el problema del sufrimiento del justo y la soberanía de Dios.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Salmos
                </h4>
                <p className="book-subtitle">
                  El himnario de Israel
                </p>
                <p className="book-desc">
                  Colección de cantos, oraciones y poemas que expresan toda la gama de emociones humanas ante Dios.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Proverbios
                </h4>
                <p className="book-subtitle">
                  Sabiduría práctica
                </p>
                <p className="book-desc">
                  Colección de dichos sabios que enseñan cómo vivir con prudencia y temor de Dios.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Eclesiastés
                </h4>
                <p className="book-subtitle">
                  La vanidad de la vida
                </p>
                <p className="book-desc">
                  Reflexiona sobre la fugacidad de la vida y la búsqueda de significado bajo el sol.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Cantares
                </h4>
                <p className="book-subtitle">
                  El amor divino
                </p>
                <p className="book-desc">
                  Poema de amor que celebra el matrimonio y simboliza la relación entre Dios y su pueblo.
                </p>
              </article>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-6') ? ' visible' : ''}`} style={{ transitionDelay: '0.05s' }} ref={p.v.observar('r-6')}>
            <div className="category-head">
              <div className="category-icon category-icon--at">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
                  <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
                  <path d="M8 6v8" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  Profetas mayores
                </h3>
                <p className="category-sub">
                  Voces de juicio y esperanza · 5 libros
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Isaías
                </h4>
                <p className="book-subtitle">
                  El evangelio del AT
                </p>
                <p className="book-desc">
                  Profecías sobre el juicio de Israel y las naciones, pero también sobre la venida del Mesías y su reino.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Jeremías
                </h4>
                <p className="book-subtitle">
                  El profeta llorón
                </p>
                <p className="book-desc">
                  Advierte sobre el juicio inminente de Judá por Babilonia, pero también anuncia un nuevo pacto.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Lamentaciones
                </h4>
                <p className="book-subtitle">
                  Llanto por Jerusalén
                </p>
                <p className="book-desc">
                  Poemas que lamentan la destrucción de Jerusalén, reconociendo la justicia de Dios en el juicio.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Ezequiel
                </h4>
                <p className="book-subtitle">
                  Visiones y restauración
                </p>
                <p className="book-desc">
                  Profetiza desde el exilio, con visiones dramáticas sobre el juicio y la restauración futura.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Daniel
                </h4>
                <p className="book-subtitle">
                  Profecía apocalíptica
                </p>
                <p className="book-desc">
                  Visiones proféticas sobre los reinos mundiales y el establecimiento final del reino de Dios.
                </p>
              </article>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-7') ? ' visible' : ''}`} style={{ transitionDelay: '0.1s' }} ref={p.v.observar('r-7')}>
            <div className="category-head">
              <div className="category-icon category-icon--at">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
                  <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
                  <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  Profetas menores
                </h3>
                <p className="category-sub">
                  Doce voces, un mensaje · 12 libros
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Oseas
                </h4>
                <p className="book-subtitle">
                  Amor redentor
                </p>
                <p className="book-desc">
                  Usa la relación matrimonial para ilustrar el amor fiel de Dios y la infidelidad de Israel.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Joel
                </h4>
                <p className="book-subtitle">
                  El día del Señor
                </p>
                <p className="book-desc">
                  Llama al arrepentimiento ante una plaga de langostas y profetiza sobre el derramamiento del Espíritu.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Amós
                </h4>
                <p className="book-subtitle">
                  Justicia social
                </p>
                <p className="book-desc">
                  Denuncia la injusticia social y la hipocresía religiosa de Israel en tiempos de prosperidad.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Abdías
                </h4>
                <p className="book-subtitle">
                  Juicio a Edom
                </p>
                <p className="book-desc">
                  Es el libro más corto del AT y profetiza el juicio de Edom por su hostilidad hacia Israel.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Jonás
                </h4>
                <p className="book-subtitle">
                  Misión a Nínive
                </p>
                <p className="book-desc">
                  Narra la historia del profeta que huye de su misión a Nínive, mostrando la misericordia de Dios para todas las naciones.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Miqueas
                </h4>
                <p className="book-subtitle">
                  Justicia y misericordia
                </p>
                <p className="book-desc">
                  Alterna mensajes de juicio y esperanza, incluyendo la profecía del nacimiento del Mesías en Belén.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Nahúm
                </h4>
                <p className="book-subtitle">
                  Caída de Nínive
                </p>
                <p className="book-desc">
                  Profetiza la destrucción de Nínive como juicio divino por su crueldad y arrogancia.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Habacuc
                </h4>
                <p className="book-subtitle">
                  Fe en tiempos difíciles
                </p>
                <p className="book-desc">
                  Dialoga con Dios sobre el problema del mal y concluye con una afirmación de fe en tiempos de adversidad.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Sofonías
                </h4>
                <p className="book-subtitle">
                  El día de la ira
                </p>
                <p className="book-desc">
                  Profetiza el juicio del “día del Señor”, pero también la restauración del remanente fiel.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Hageo
                </h4>
                <p className="book-subtitle">
                  Reconstrucción del templo
                </p>
                <p className="book-desc">
                  Exhorta a los judíos que regresaron del exilio a reconstruir el templo, prometiendo bendiciones futuras.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Zacarías
                </h4>
                <p className="book-subtitle">
                  Visiones y Mesías
                </p>
                <p className="book-desc">
                  Contiene visiones simbólicas y claras profecías mesiánicas sobre la primera y segunda venida de Cristo.
                </p>
              </article>
              <article className="book-card book-card--at">
                <h4 className="book-title">
                  Malaquías
                </h4>
                <p className="book-subtitle">
                  Último profeta del AT
                </p>
                <p className="book-desc">
                  Denuncia la infidelidad espiritual de Israel y anuncia la venida del precursor y del Mesías.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section className="testament-section testament-section--nt" id="nuevo">
        <div className="container">
          <div className={`testament-head reveal${p.v.visto('r-8') ? ' visible' : ''}`} style={{ transitionDelay: '0.15s' }} ref={p.v.observar('r-8')}>
            <span className="testament-eyebrow">
              La corriente del cielo
            </span>
            <h2>
              El Nuevo Testamento
            </h2>
            <p>
              27 libros escritos en griego koiné que narran la vida de Cristo, el nacimiento de la iglesia y el cumplimiento de las promesas del Antiguo Testamento.
            </p>
          </div>
          <div className="testament-intro">
            <div className={`intro-card reveal${p.v.visto('r-9') ? ' visible' : ''}`} style={{ transitionDelay: '0.2s' }} ref={p.v.observar('r-9')}>
              <h3>
                Aspectos importantes
              </h3>
              <ul>
                <li>
                  Contiene 27 libros escritos en griego koiné en el primer siglo
                </li>
                <li>
                  Narra la vida, muerte y resurrección de Jesucristo
                </li>
                <li>
                  Registra el nacimiento y expansión de la iglesia primitiva
                </li>
                <li>
                  Incluye las cartas apostólicas con enseñanza doctrinal y práctica
                </li>
                <li>
                  Culmina con la revelación profética del libro de Apocalipsis
                </li>
                <li>
                  Revela el cumplimiento del plan redentor anunciado en el AT
                </li>
              </ul>
            </div>
            <div className={`intro-card reveal${p.v.visto('r-10') ? ' visible' : ''}`} style={{ transitionDelay: '0.0s' }} ref={p.v.observar('r-10')}>
              <h3>
                Conexiones con el AT
              </h3>
              <ul>
                <li>
                  Cristo cumple más de 300 profecías mesiánicas del AT
                </li>
                <li>
                  Su sacrificio da cumplimiento al sistema sacrificial levítico
                </li>
                <li>
                  Es el Cordero pascual y el sumo sacerdote según Melquisedec
                </li>
                <li>
                  La iglesia es el templo del Espíritu que sucede al templo físico
                </li>
                <li>
                  Los apóstoles interpretan el AT a la luz de la persona de Cristo
                </li>
                <li>
                  El nuevo pacto profetizado por Jeremías se establece en su sangre
                </li>
              </ul>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-11') ? ' visible' : ''}`} style={{ transitionDelay: '0.05s' }} ref={p.v.observar('r-11')}>
            <div className="category-head">
              <div className="category-icon category-icon--nt">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v16" />
                  <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  Los evangelios
                </h3>
                <p className="category-sub">
                  Cuatro retratos de Cristo · 4 libros
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Mateo
                </h4>
                <p className="book-subtitle">
                  Jesús, el Rey Mesiánico
                </p>
                <p className="book-desc">
                  Presenta a Jesús como el Rey de los judíos, el Mesías prometido que cumple las profecías del AT.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Marcos
                </h4>
                <p className="book-subtitle">
                  Jesús, el Siervo
                </p>
                <p className="book-desc">
                  Retrata a Jesús como el Siervo sufriente, enfocándose en sus acciones más que en sus discursos.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Lucas
                </h4>
                <p className="book-subtitle">
                  Jesús, el Hijo del Hombre
                </p>
                <p className="book-desc">
                  Muestra a Jesús como el Hijo del Hombre perfecto, destacando su humanidad y compasión por los marginados.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Juan
                </h4>
                <p className="book-subtitle">
                  Jesús, el Hijo de Dios
                </p>
                <p className="book-desc">
                  Enfatiza la deidad de Cristo, sus siete señales milagrosas y sus declaraciones “Yo soy”.
                </p>
              </article>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-12') ? ' visible' : ''}`} style={{ transitionDelay: '0.1s' }} ref={p.v.observar('r-12')}>
            <div className="category-head">
              <div className="category-icon category-icon--nt">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  Historia de la Iglesia primitiva
                </h3>
                <p className="category-sub">
                  El evangelio en marcha · 1 libro
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Hechos
                </h4>
                <p className="book-subtitle">
                  La iglesia primitiva
                </p>
                <p className="book-desc">
                  Narra el nacimiento de la iglesia, la obra del Espíritu Santo y la expansión del evangelio desde Jerusalén.
                </p>
              </article>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-13') ? ' visible' : ''}`} style={{ transitionDelay: '0.15s' }} ref={p.v.observar('r-13')}>
            <div className="category-head">
              <div className="category-icon category-icon--nt">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  Epístolas de Pablo
                </h3>
                <p className="category-sub">
                  Doctrina para la iglesia · 13 libros
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Romanos
                </h4>
                <p className="book-subtitle">
                  La justificación por fe
                </p>
                <p className="book-desc">
                  Presentación sistemática del evangelio, la justificación por fe y la vida cristiana en el Espíritu.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  1 Corintios
                </h4>
                <p className="book-subtitle">
                  Problemas en la iglesia
                </p>
                <p className="book-desc">
                  Aborda problemas prácticos y doctrinales en la iglesia, incluyendo divisiones, inmoralidad y dones espirituales.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  2 Corintios
                </h4>
                <p className="book-subtitle">
                  Ministerio reconciliador
                </p>
                <p className="book-desc">
                  Defiende el ministerio apostólico de Pablo y enseña sobre el ministerio de reconciliación.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Gálatas
                </h4>
                <p className="book-subtitle">
                  La libertad cristiana
                </p>
                <p className="book-desc">
                  Defiende el evangelio de la gracia contra el legalismo, afirmando la libertad en Cristo y la vida en el Espíritu.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Efesios
                </h4>
                <p className="book-subtitle">
                  La iglesia de Cristo
                </p>
                <p className="book-desc">
                  Revela el propósito eterno de Dios para la iglesia, la unidad de los creyentes y la batalla espiritual.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Filipenses
                </h4>
                <p className="book-subtitle">
                  Gozo en Cristo
                </p>
                <p className="book-desc">
                  Escrita desde la prisión, exhorta al gozo en Cristo y a tener la misma actitud humilde de Jesús.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Colosenses
                </h4>
                <p className="book-subtitle">
                  La supremacía de Cristo
                </p>
                <p className="book-desc">
                  Afirma la deidad y supremacía de Cristo contra falsas enseñanzas que lo minimizaban.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  1 Tesalonicenses
                </h4>
                <p className="book-subtitle">
                  La venida del Señor
                </p>
                <p className="book-desc">
                  Exhorta a la santidad y enseña sobre la segunda venida de Cristo y el rapto de la iglesia.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  2 Tesalonicenses
                </h4>
                <p className="book-subtitle">
                  El día del Señor
                </p>
                <p className="book-desc">
                  Corrige malentendidos sobre la segunda venida y advierte sobre el hombre de pecado que aparecerá antes.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  1 Timoteo
                </h4>
                <p className="book-subtitle">
                  Orden en la iglesia
                </p>
                <p className="book-desc">
                  Instruye a Timoteo sobre el liderazgo, la adoración y cómo enfrentar las falsas enseñanzas en la iglesia.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  2 Timoteo
                </h4>
                <p className="book-subtitle">
                  Fidelidad ministerial
                </p>
                <p className="book-desc">
                  La última carta de Pablo, exhorta a Timoteo a permanecer fiel al evangelio frente a la apostasía y persecución.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Tito
                </h4>
                <p className="book-subtitle">
                  Orden y buenas obras
                </p>
                <p className="book-desc">
                  Instruye a Tito sobre cómo organizar la iglesia en Creta y promover la sana doctrina y las buenas obras.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Filemón
                </h4>
                <p className="book-subtitle">
                  Reconciliación cristiana
                </p>
                <p className="book-desc">
                  Carta personal que pide a Filemón que reciba a su esclavo fugitivo Onésimo como hermano en Cristo.
                </p>
              </article>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-14') ? ' visible' : ''}`} style={{ transitionDelay: '0.2s' }} ref={p.v.observar('r-14')}>
            <div className="category-head">
              <div className="category-icon category-icon--nt">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10.5 3 8 9l4 13 4-13-2.5-6" />
                  <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" />
                  <path d="M2 9h20" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  Epístola a los Hebreos
                </h3>
                <p className="category-sub">
                  La superioridad de Cristo · 1 libro
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Hebreos
                </h4>
                <p className="book-subtitle">
                  La superioridad de Cristo
                </p>
                <p className="book-desc">
                  Demuestra la superioridad de Cristo sobre los ángeles, Moisés, el sacerdocio aarónico y el sistema del AT.
                </p>
              </article>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-15') ? ' visible' : ''}`} style={{ transitionDelay: '0.0s' }} ref={p.v.observar('r-15')}>
            <div className="category-head">
              <div className="category-icon category-icon--nt">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  Epístolas generales
                </h3>
                <p className="category-sub">
                  Cartas a la iglesia dispersa · 7 libros
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Santiago
                </h4>
                <p className="book-subtitle">
                  Fe y obras
                </p>
                <p className="book-desc">
                  Enseña que la fe verdadera produce buenas obras, abordando aspectos prácticos de la vida cristiana.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  1 Pedro
                </h4>
                <p className="book-subtitle">
                  Sufrimiento cristiano
                </p>
                <p className="book-desc">
                  Exhorta a los creyentes perseguidos a perseverar en la fe, siguiendo el ejemplo de Cristo en el sufrimiento.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  2 Pedro
                </h4>
                <p className="book-subtitle">
                  Contra los falsos maestros
                </p>
                <p className="book-desc">
                  Advierte contra los falsos maestros y exhorta al crecimiento espiritual y conocimiento de Cristo.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  1 Juan
                </h4>
                <p className="book-subtitle">
                  Comunión con Dios
                </p>
                <p className="book-desc">
                  Enfatiza el amor, la luz y la vida que caracterizan la comunión con Dios y con los hermanos.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  2 Juan
                </h4>
                <p className="book-subtitle">
                  Verdad y amor
                </p>
                <p className="book-desc">
                  Breve carta que exhorta a andar en verdad y amor, y a rechazar a los falsos maestros.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  3 Juan
                </h4>
                <p className="book-subtitle">
                  Hospitalidad cristiana
                </p>
                <p className="book-desc">
                  Elogia a Gayo por su hospitalidad hacia los ministros itinerantes y advierte contra el autoritarismo de Diótrefes.
                </p>
              </article>
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Judas
                </h4>
                <p className="book-subtitle">
                  Contra la apostasía
                </p>
                <p className="book-desc">
                  Exhorta a contender por la fe contra los falsos maestros que promueven la inmoralidad y niegan a Cristo.
                </p>
              </article>
            </div>
          </div>
          <div className={`category-block reveal${p.v.visto('r-16') ? ' visible' : ''}`} style={{ transitionDelay: '0.05s' }} ref={p.v.observar('r-16')}>
            <div className="category-head">
              <div className="category-icon category-icon--nt">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <div>
                <h3 className="category-title">
                  Literatura apocalíptica
                </h3>
                <p className="category-sub">
                  La revelación final · 1 libro
                </p>
              </div>
            </div>
            <div className="books-grid">
              <article className="book-card book-card--nt">
                <h4 className="book-title">
                  Apocalipsis
                </h4>
                <p className="book-subtitle">
                  La revelación final
                </p>
                <p className="book-desc">
                  Revela la consumación del plan de Dios, el juicio final y el establecimiento del reino eterno.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section className="confluence-section">
        <div className="container">
          <div className={`testament-head reveal${p.v.visto('r-17') ? ' visible' : ''}`} style={{ transitionDelay: '0.1s' }} ref={p.v.observar('r-17')}>
            <span className="testament-eyebrow">
              Donde las corrientes se encuentran
            </span>
            <h2>
              Figuras bíblicas: de Antiguo a Nuevo Testamento
            </h2>
            <p>
              Descubre las conexiones tipológicas entre ambos testamentos, donde personas, objetos y eventos del Antiguo Testamento prefiguran a Cristo y su obra.
            </p>
          </div>
          <div className="typo-grid">
            <a className={`typo-card reveal${p.v.visto('r-18') ? ' visible' : ''}`} href="/page/Figuras Bíblicas/templo-figuras.html" style={{ transitionDelay: '0.15s' }} ref={p.v.observar('r-18')}>
              <div className="typo-icon">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 18v-7" />
                  <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
                  <path d="M14 18v-7" />
                  <path d="M18 18v-7" />
                  <path d="M3 22h18" />
                  <path d="M6 18v-7" />
                </svg>
              </div>
              <h3 className="typo-title">
                Templo y sus figuras
              </h3>
              <p className="typo-desc">
                El tabernáculo y el templo son tipos poderosos de Cristo y de la iglesia, revelando la presencia de Dios entre su pueblo.
              </p>
              <span className="typo-link">
                Explorar{" "}
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
            {" "}
            <a className={`typo-card reveal${p.v.visto('r-19') ? ' visible' : ''}`} href="/page/Figuras Bíblicas/temple-3d.html" style={{ transitionDelay: '0.2s' }} ref={p.v.observar('r-19')}>
              <div className="typo-icon">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  <path d="m3.3 7 8.7 5 8.7-5" />
                  <path d="M12 22V12" />
                </svg>
              </div>
              <h3 className="typo-title">
                Templo en 3D
              </h3>
              <p className="typo-desc">
                Modelo tridimensional interactivo del templo de Salomón para explorar su estructura y simbolismo en detalle.
              </p>
              <span className="typo-link">
                Explorar{" "}
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
            {" "}
            <a className={`typo-card reveal${p.v.visto('r-20') ? ' visible' : ''}`} href="/page/Figuras Bíblicas/nombres-simbologia.html" style={{ transitionDelay: '0.0s' }} ref={p.v.observar('r-20')}>
              <div className="typo-icon">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 12h-5" />
                  <path d="M15 8h-5" />
                  <path d="M19 17V5a2 2 0 0 0-2-2H4" />
                  <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
                </svg>
              </div>
              <h3 className="typo-title">
                Nombres y simbología
              </h3>
              <p className="typo-desc">
                Los nombres en la Biblia contienen profundos significados simbólicos que revelan aspectos del carácter y propósito divino.
              </p>
              <span className="typo-link">
                Explorar{" "}
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
            {" "}
            <a className={`typo-card reveal${p.v.visto('r-21') ? ' visible' : ''}`} href="/page/Figuras Bíblicas/sacrificios-figuras.html" style={{ transitionDelay: '0.05s' }} ref={p.v.observar('r-21')}>
              <div className="typo-icon">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
                </svg>
              </div>
              <h3 className="typo-title">
                Sacrificios y figuras
              </h3>
              <p className="typo-desc">
                El sistema sacrificial del AT prefigura el sacrificio perfecto de Cristo en la cruz, revelando aspectos de su obra expiatoria.
              </p>
              <span className="typo-link">
                Explorar{" "}
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
            {" "}
            <a className={`typo-card reveal${p.v.visto('r-22') ? ' visible' : ''}`} href="/page/Figuras Bíblicas/figuras-cristo.html" style={{ transitionDelay: '0.1s' }} ref={p.v.observar('r-22')}>
              <div className="typo-icon">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
                  <path d="M5 21h14" />
                </svg>
              </div>
              <h3 className="typo-title">
                Figuras de Cristo
              </h3>
              <p className="typo-desc">
                Personajes, objetos y eventos del AT que prefiguran a Cristo, revelando diferentes aspectos de su persona y ministerio.
              </p>
              <span className="typo-link">
                Explorar{" "}
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
            {" "}
            <a className={`typo-card reveal${p.v.visto('r-23') ? ' visible' : ''}`} href="/page/Figuras Bíblicas/tipologia-cantares.html" style={{ transitionDelay: '0.15s' }} ref={p.v.observar('r-23')}>
              <div className="typo-icon">
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </div>
              <h3 className="typo-title">
                Tipología de Cantares
              </h3>
              <p className="typo-desc">
                El Cantar de los Cantares como poema nupcial que simboliza la relación de amor entre Cristo y su iglesia.
              </p>
              <span className="typo-link">
                Explorar{" "}
                <svg className="ic " viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
            {" "}
            <a className={`typo-card reveal${p.v.visto('r-24') ? ' visible' : ''}`} href="/page/Figuras Bíblicas/imagen-de-fe.html" style={{ transitionDelay: '0.2s' }} ref={p.v.observar('r-24')}>
              <div className="typo-icon">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
              </div>
              <h3 className="typo-title">
                Galería bíblica
              </h3>
              <p className="typo-desc">
                Galería de 125 ilustraciones originales que recorre las escenas más reconocidas de la Biblia, de Génesis a Apocalipsis.
              </p>
              <span className="typo-link">
                Abrir galería{" "}
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </section>
      <section className="timeline-section">
        <div className="container">
          <div className={`testament-head reveal${p.v.visto('r-25') ? ' visible' : ''}`} style={{ transitionDelay: '0.0s' }} ref={p.v.observar('r-25')}>
            <span className="testament-eyebrow" style={{ color: "var(--confluencia)" }}>
              El curso del río
            </span>
            <h2>
              Historia de la revelación bíblica
            </h2>
            <p>
              Un recorrido por los momentos clave en la revelación progresiva de Dios, de Génesis a Apocalipsis.
            </p>
          </div>
          <div className="river-line">
            <div className={`river-item river-item--at reveal${p.v.visto('r-26') ? ' visible' : ''}`} style={{ transitionDelay: '0.05s' }} ref={p.v.observar('r-26')}>
              <div className="river-node" />
              <div className="river-content">
                <span className="river-date">
                  Creación · 4000 a. C. aprox.
                </span>
                <h3 className="river-title">
                  Génesis: los orígenes
                </h3>
                <p className="river-desc">
                  Dios crea el mundo y al ser humano. Tras la caída, promete un Redentor (Gn 3:15) que aplastaría la cabeza de la serpiente.
                </p>
              </div>
            </div>
            <div className={`river-item river-item--at reveal${p.v.visto('r-27') ? ' visible' : ''}`} style={{ transitionDelay: '0.1s' }} ref={p.v.observar('r-27')}>
              <div className="river-node" />
              <div className="river-content">
                <span className="river-date">
                  2000 a. C. aprox.
                </span>
                <h3 className="river-title">
                  El pacto abrahámico
                </h3>
                <p className="river-desc">
                  Dios establece un pacto con Abraham, prometiendo bendecir a todas las naciones a través de su descendencia (Gn 12:1-3).
                </p>
              </div>
            </div>
            <div className={`river-item river-item--at reveal${p.v.visto('r-28') ? ' visible' : ''}`} style={{ transitionDelay: '0.15s' }} ref={p.v.observar('r-28')}>
              <div className="river-node" />
              <div className="river-content">
                <span className="river-date">
                  1446 a. C. aprox.
                </span>
                <h3 className="river-title">
                  El éxodo y la ley
                </h3>
                <p className="river-desc">
                  Dios libera a Israel de Egipto y entrega la ley a Moisés, estableciendo un sistema que prefigura la obra de Cristo.
                </p>
              </div>
            </div>
            <div className={`river-item river-item--at reveal${p.v.visto('r-29') ? ' visible' : ''}`} style={{ transitionDelay: '0.2s' }} ref={p.v.observar('r-29')}>
              <div className="river-node" />
              <div className="river-content">
                <span className="river-date">
                  1000 a. C. aprox.
                </span>
                <h3 className="river-title">
                  El pacto davídico
                </h3>
                <p className="river-desc">
                  Dios promete a David que su descendiente reinaría eternamente (2 Sam 7:12-16), apuntando al Mesías.
                </p>
              </div>
            </div>
            <div className={`river-item river-item--at reveal${p.v.visto('r-30') ? ' visible' : ''}`} style={{ transitionDelay: '0.0s' }} ref={p.v.observar('r-30')}>
              <div className="river-node" />
              <div className="river-content">
                <span className="river-date">
                  750–400 a. C.
                </span>
                <h3 className="river-title">
                  Era de los profetas
                </h3>
                <p className="river-desc">
                  Los profetas anuncian el juicio sobre Israel pero también la futura venida del Mesías y el nuevo pacto.
                </p>
              </div>
            </div>
            <div className={`river-item river-item--nt reveal${p.v.visto('r-31') ? ' visible' : ''}`} style={{ transitionDelay: '0.05s' }} ref={p.v.observar('r-31')}>
              <div className="river-node" />
              <div className="river-content">
                <span className="river-date">
                  4 a. C.–30 d. C.
                </span>
                <h3 className="river-title">
                  Jesús: la Palabra encarnada
                </h3>
                <p className="river-desc">
                  El Hijo de Dios viene al mundo, cumpliendo las profecías del AT a través de su vida, muerte y resurrección.
                </p>
              </div>
            </div>
            <div className={`river-item river-item--nt reveal${p.v.visto('r-32') ? ' visible' : ''}`} style={{ transitionDelay: '0.1s' }} ref={p.v.observar('r-32')}>
              <div className="river-node" />
              <div className="river-content">
                <span className="river-date">
                  30–100 d. C.
                </span>
                <h3 className="river-title">
                  La iglesia primitiva
                </h3>
                <p className="river-desc">
                  El evangelio se extiende por todo el mundo romano a través de los apóstoles, formándose la iglesia.
                </p>
              </div>
            </div>
            <div className={`river-item river-item--nt reveal${p.v.visto('r-33') ? ' visible' : ''}`} style={{ transitionDelay: '0.15s' }} ref={p.v.observar('r-33')}>
              <div className="river-node" />
              <div className="river-content">
                <span className="river-date">
                  95 d. C. aprox.
                </span>
                <h3 className="river-title">
                  Apocalipsis: la revelación final
                </h3>
                <p className="river-desc">
                  Juan recibe la revelación final que muestra el triunfo definitivo de Cristo y el establecimiento de su reino eterno.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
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
                  {" "}ministeriolagloriaesdelsenor7@gmail.com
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
          © 2026 Ministerio "La Gloria es del Señor" — Antiguo y Nuevo Testamento
        </div>
      </footer>
    </>
  )
}
