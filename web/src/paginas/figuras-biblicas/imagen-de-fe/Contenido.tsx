// Convertido de page/Figuras Bíblicas/imagen-de-fe.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
// Rediseño: visor con zoom y deslizamiento, presentación, pantalla completa, favoritas y miniaturas.
import { Heart, Maximize, Pause, Play } from 'lucide-react'
import type { EstadoGaleria } from './estado'
import { LienzoZoom } from './LienzoZoom'

export function Contenido({ p }: { p: EstadoGaleria }) {
  return (
    <>
      <a className="skip-link" href="#galeria">
        Saltar a la galería
      </a>
      <header className={`site-header${p.desplazado ? ' scrolled' : ''}`} id="site-header">
        <a className="brand" href="/index.html" aria-label="Volver al inicio">
          <img src="/images/EMD.png?v=2" alt="" width="42" height="42" />
          {" "}
          <span className="brand-copy">
            <strong>
              La Gloria es del Señor
            </strong>
            {" "}
            <small>
              Ministerio EMD
            </small>
          </span>
        </a>
        <nav className="header-nav" aria-label="Navegación de la sección">
          <a href="/page/Figuras Bíblicas/at-a-nt.html">
            Figuras bíblicas
          </a>
          {" "}
          <a href="#galeria">
            Galería bíblica
          </a>
          {" "}
          <a href="/index.html">
            Inicio
          </a>
        </nav>
        <button className="menu-toggle" type="button" aria-controls="mobile-nav" onClick={p.alternarMenu} aria-expanded={p.menuAbierto} aria-label={p.menuAbierto ? 'Cerrar menú' : 'Abrir menú'}>
          <span />
          <span />
          <span />
        </button>
      </header>
      <nav className="mobile-nav" id="mobile-nav" aria-label="Navegación móvil" hidden={!p.menuAbierto}>
        <a href="#galeria" onClick={p.cerrarMenu}>
          Explorar galería
        </a>
        {" "}
        <a href="/page/Figuras Bíblicas/at-a-nt.html" onClick={p.cerrarMenu}>
          Antiguo y Nuevo Testamento
        </a>
        {" "}
        <a href="/index.html" onClick={p.cerrarMenu}>
          Volver al inicio
        </a>
      </nav>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-image" role="img" aria-label="Panorama original que recorre escenas desde el Edén hasta la nueva Jerusalén" />
          <div className="hero-shade" />
          <div className="hero-grain" />
          <div className="hero-content">
            <p className="eyebrow">
              Archivo visual de las Escrituras
            </p>
            <h1 id="hero-title">
              Galería
              <br />
              <em>
                bíblica
              </em>
            </h1>
            <p className="hero-lead">
              Ciento veinticinco escenas. Una sola historia de creación, pacto, redención y esperanza.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#galeria">
                Entrar a la galería{" "}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              {" "}
              <a className="text-action" href="#recorrido">
                Conocer el recorrido
              </a>
            </div>
          </div>
          <div className="hero-index" aria-label="Resumen de la colección">
            <div>
              <strong>
                125
              </strong>
              <span>
                escenas originales
              </span>
            </div>
            <div>
              <strong>
                73
              </strong>
              <span>
                Antiguo Testamento
              </span>
            </div>
            <div>
              <strong>
                52
              </strong>
              <span>
                Nuevo Testamento
              </span>
            </div>
          </div>
          <a className="scroll-cue" href="#recorrido" aria-label="Continuar hacia la introducción">
            <span />
          </a>
        </section>
        <section className="story-intro" id="recorrido" aria-labelledby="story-title">
          <div className="section-marker" aria-hidden="true">
            <span>
              01
            </span>
          </div>
          <div className={`story-heading reveal${p.v.visto('r-0') ? ' visible' : ''}`} ref={p.v.observar('r-0')}>
            <p className="section-kicker">
              De Génesis a Apocalipsis
            </p>
            <h2 id="story-title">
              La Palabra
              <br />
              hecha{" "}
              <em>
                imagen
              </em>
            </h2>
          </div>
          <div className={`story-copy reveal${p.v.visto('r-1') ? ' visible' : ''}`} ref={p.v.observar('r-1')}>
            <p className="story-dropcap">
              Cada obra de esta colección fue creada para acercarnos al contexto, la emoción y el significado de una escena bíblica reconocida.
            </p>
            <p>
              El recorrido avanza de forma cronológica: los orígenes, los patriarcas, el éxodo, los reyes y profetas, la vida de Jesús, la iglesia naciente y la visión final de esperanza.
            </p>
            <div className="testament-key" aria-label="Clave de colores">
              <span>
                <i className="at-dot" />
                {" "}Antiguo Testamento
              </span>
              {" "}
              <span>
                <i className="nt-dot" />
                {" "}Nuevo Testamento
              </span>
            </div>
          </div>
        </section>
        <section className="gallery-section" id="galeria" aria-labelledby="gallery-title">
          <div className="gallery-heading">
            <div>
              <p className="section-kicker">
                Colección completa
              </p>
              <h2 id="gallery-title">
                Escenas que permanecen
              </h2>
            </div>
            <p>
              Selecciona una imagen para ampliar la obra, leer el contexto y continuar el recorrido.
            </p>
          </div>
          <div className="gallery-tools" id="gallery-tools">
            <div className="search-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.7-3.7" />
              </svg>
              <label className="sr-only" htmlFor="gallery-search">
                Buscar una escena o referencia bíblica
              </label>
              <input id="gallery-search" type="search" placeholder="Buscar escena o referencia…" autoComplete="off" value={p.busqueda} onChange={(e) => p.buscar(e.target.value)} />
            </div>
            <div className="filter-group" role="group" aria-label="Filtrar por testamento">
              <button className={`filter-btn${p.testamento === 'all' ? ' active' : ''}`} type="button" data-testament="all" onClick={() => p.elegirTestamento('all')} aria-pressed={p.testamento === 'all'}>
                Todas{" "}
                <span>
                  125
                </span>
              </button>
              <button className={`filter-btn${p.testamento === 'AT' ? ' active' : ''}`} type="button" data-testament="AT" onClick={() => p.elegirTestamento('AT')} aria-pressed={p.testamento === 'AT'}>
                Antiguo{" "}
                <span>
                  73
                </span>
              </button>
              <button className={`filter-btn${p.testamento === 'NT' ? ' active' : ''}`} type="button" data-testament="NT" onClick={() => p.elegirTestamento('NT')} aria-pressed={p.testamento === 'NT'}>
                Nuevo{" "}
                <span>
                  52
                </span>
              </button>
            </div>
            <label className="category-wrap">
              <span className="sr-only">
                Filtrar por categoría
              </span>
              <select id="category-filter" value={p.categoria} onChange={(e) => p.elegirCategoria(e.target.value)}>
                  <option value="all">
                    Todos los contextos
                  </option>
{p.opcionesCategoria}
              </select>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m7 10 5 5 5-5" />
              </svg>
            </label>
          </div>
          <div className="galeria-extra">
            <button type="button" className="filtro-favoritas" aria-pressed={p.soloFavoritas} onClick={p.alternarSoloFavoritas}>
              <Heart aria-hidden /> Mis favoritas <span>{p.favoritas.size}</span>
            </button>
            <button type="button" className="recorrer" onClick={p.recorrer}>
              <Play aria-hidden /> Recorrer toda la Biblia
            </button>
          </div>
          <div className="results-line" aria-live="polite">
            <p>
              <strong id="results-count">
{p.visibles}
              </strong>
              {" "}escenas visibles
            </p>
            <span />
            <button id="reset-filters" type="button" hidden={!p.hayFiltros} onClick={p.limpiar}>
              Limpiar filtros
            </button>
          </div>
          <div className="gallery-grid" id="gallery-grid">
{p.tarjetas}
          </div>
          <div className="empty-state" id="empty-state" hidden={p.visibles !== 0}>
            <span>
              Sin coincidencias
            </span>
            <h3>
              No encontramos esa escena
            </h3>
            <p>
              Prueba con un personaje, un libro de la Biblia o cambia los filtros.
            </p>
            <button type="button" data-reset onClick={p.limpiar}>
              Ver las 125 escenas
            </button>
          </div>
        </section>
        <section className="closing-verse" aria-label="Cierre de la colección">
          <div className="closing-line" />
          <blockquote>
            <p>
              «Abre mis ojos, y miraré las maravillas de tu ley».
            </p>
            <cite>
              Salmos 119:18
            </cite>
          </blockquote>
          <a href="#galeria">
            Volver al comienzo de la galería{" "}
            <span>
              ↑
            </span>
          </a>
        </section>
      </main>
      <footer className="site-footer">
        <div>
          <span className="footer-mark">
            GB
          </span>
          <p>
            <strong>
              Galería bíblica
            </strong>
            <br />
            Una colección del Ministerio “La Gloria es del Señor”.
          </p>
        </div>
        <p>
          125 ilustraciones originales creadas para esta galería.
        </p>
        <a href="mailto:ministeriolagloriaesdelsenor7@gmail.com">
          Contacto
        </a>
      </footer>
      <dialog className="art-dialog" id="art-dialog" aria-labelledby="dialog-title" ref={p.refVisor} onClick={(e) => e.target === e.currentTarget && p.cerrarVisor()} onClose={p.alCerrarVisor}>
        <div className="dialog-shell">
          <button className="dialog-close" type="button" aria-label="Cerrar visor" onClick={p.cerrarVisor}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
          <div className="dialog-art">
            {p.escena && (
              <LienzoZoom
                src={p.imagen(p.escena)}
                alt={`Representación artística original: ${p.escena.title}`}
                alDeslizar={p.mover}
              />
            )}
            <span className="dialog-number" id="dialog-number">
{p.escena && `Escena ${String(p.escena.id).padStart(2, '0')}`}
            </span>
          </div>
          <article className="dialog-copy">
            <p className={p.escena?.testament === 'NT' ? 'dialog-testament nt' : 'dialog-testament'} id="dialog-testament">
{p.escena && `${p.escena.testament === 'AT' ? 'Antiguo Testamento' : 'Nuevo Testamento'} · ${p.escena.category}`}
            </p>
            <h2 id="dialog-title">
{p.escena?.title}
            </h2>
            <p className="dialog-reference" id="dialog-reference">
{p.escena?.reference}
            </p>
            <div className="dialog-rule" />
            <p className="dialog-description" id="dialog-description">
{p.escena?.description}
            </p>
            <p className="dialog-note">
              Ilustración original de la colección Galería bíblica.
            </p>
            <div className="dialog-actions">
              {p.escena && (
                <button
                  type="button"
                  className={`favorita${p.favoritas.has(p.escena.id) ? ' marcada' : ''}`}
                  aria-pressed={p.favoritas.has(p.escena.id)}
                  onClick={() => p.escena && p.alternarFavorita(p.escena.id)}
                >
                  <Heart aria-hidden /> {p.favoritas.has(p.escena.id) ? 'En tus favoritas' : 'Guardar en favoritas'}
                </button>
              )}
              <button type="button" className="presentar" aria-pressed={p.presentando} onClick={p.alternarPresentacion}>
                {p.presentando ? <Pause aria-hidden /> : <Play aria-hidden />} {p.presentando ? 'Pausar' : 'Presentación'}
              </button>
              <button type="button" className="presentar" onClick={p.pantallaCompleta} aria-label="Pantalla completa">
                <Maximize aria-hidden />
              </button>
              <button className="copy-reference" id="copy-reference" type="button" onClick={p.copiar}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                {" "}Copiar referencia
              </button>
              <span id="copy-status" role="status">
{p.copiado}
              </span>
            </div>
            <div className="dialog-pagination">
              <button className="dialog-prev" type="button" aria-label="Escena anterior" onClick={() => p.mover(-1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
                {" "}Anterior
              </button>
              <span id="dialog-progress">
{p.avance}
              </span>
              <button className="dialog-next" type="button" aria-label="Escena siguiente" onClick={() => p.mover(1)}>
                Siguiente{" "}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
            {p.presentando && <div className="presentacion-barra" key={p.escena?.id} aria-hidden="true" />}
            <ol className="miniaturas" aria-label="Escenas">
              {p.miniaturas.map((m) => (
                <li key={m.id}>
                  <button
                    type="button"
                    aria-current={m.id === p.escena?.id ? 'true' : undefined}
                    aria-label={`Escena ${m.id}: ${m.title}`}
                    onClick={() => p.irA(m.id)}
                    ref={(el) => {
                      // Centra la miniatura actual moviendo solo la tira, sin desplazar el panel.
                      const tira = el?.closest('ol')
                      if (el && tira && m.id === p.escena?.id) tira.scrollLeft = el.offsetLeft - tira.clientWidth / 2 + el.clientWidth / 2
                    }}
                  >
                    <img src={p.imagen(m)} alt="" loading="lazy" />
                  </button>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </dialog>
    </>
  )
}
