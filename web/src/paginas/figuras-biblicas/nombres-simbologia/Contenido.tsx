// Convertido de page/Figuras Bíblicas/nombres-simbologia.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
import type { EstadoNombres } from './estado'

export function Contenido({ p }: { p: EstadoNombres }) {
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
      <div className="scroll-container">
        <div className="scroll-header">
          <h1 className="main-title">
            Los nombres y su simbología
          </h1>
          <h2 className="subtitle">
            Un viaje por el significado de los nombres en las Sagradas Escrituras
          </h2>
          <div className="scroll-intro">
            <p>
              En la tradición hebrea, los nombres no eran simples etiquetas, sino que transportaban significados profundos que revelaban el carácter, el destino o las circunstancias del nacimiento de una persona. Cada nombre era una declaración profética, una bendición o un recordatorio de la intervención divina. En este pergamino antiguo, exploraremos los significados y simbolismos de nombres bíblicos que han trascendido generaciones, revelando la sabiduría oculta en cada designación.
            </p>
            <p>
              Los nombres registrados en las Escrituras revelan no solo la identidad de las personas, sino también aspectos del plan divino y su propósito en la historia de la redención. Desde Adán hasta los apóstoles, cada nombre nos cuenta una historia y nos acerca a la comprensión de la inmensa riqueza cultural y espiritual que la Biblia contiene.
            </p>
          </div>
        </div>
        <div className="nav-container">
          <div className="search-container">
            <input type="text" className="search-input" placeholder="Buscar un nombre bíblico..." id="searchInput" value={p.texto} onChange={(e) => p.escribir(e.target.value)} onKeyUp={(e) => e.key === 'Enter' && p.buscar()} />
            <button className="search-btn" id="searchBtn" onClick={p.buscar} aria-label="Buscar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ width: "1em", height: "1em" }}>
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
              </svg>
            </button>
          </div>
          <div className="nav-scroll">
            <div className={`nav-item${p.categoria === 'todos' ? ' active' : ''}`} data-category="todos" onClick={() => p.elegir('todos')} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.elegir('todos'))} aria-pressed={p.categoria === 'todos'}>
              Todos los nombres
            </div>
            <div className={`nav-item${p.categoria === 'adam' ? ' active' : ''}`} data-category="adam" onClick={() => p.elegir('adam')} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.elegir('adam'))} aria-pressed={p.categoria === 'adam'}>
              Patriarcas
            </div>
            <div className={`nav-item${p.categoria === 'moises' ? ' active' : ''}`} data-category="moises" onClick={() => p.elegir('moises')} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.elegir('moises'))} aria-pressed={p.categoria === 'moises'}>
              Éxodo y jueces
            </div>
            <div className={`nav-item${p.categoria === 'david' ? ' active' : ''}`} data-category="david" onClick={() => p.elegir('david')} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.elegir('david'))} aria-pressed={p.categoria === 'david'}>
              Reyes y profetas
            </div>
            <div className={`nav-item${p.categoria === 'jesus' ? ' active' : ''}`} data-category="jesus" onClick={() => p.elegir('jesus')} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.elegir('jesus'))} aria-pressed={p.categoria === 'jesus'}>
              Tiempo de Cristo
            </div>
            <div className={`nav-item${p.categoria === 'apostoles' ? ' active' : ''}`} data-category="apostoles" onClick={() => p.elegir('apostoles')} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.elegir('apostoles'))} aria-pressed={p.categoria === 'apostoles'}>
              Apóstoles e Iglesia
            </div>
          </div>
        </div>
        <div className={`scroll-section${p.categoria === 'adam' ? ' active' : ''}`} id="adam">
          <h2 className="category-heading">
            Patriarcas
          </h2>
          <div className="names-grid">
{p.tarjetas('adam')}
          </div>
        </div>
        <div className={`scroll-section${p.categoria === 'moises' ? ' active' : ''}`} id="moises">
          <h2 className="category-heading">
            Éxodo y jueces
          </h2>
          <div className="names-grid">
{p.tarjetas('moises')}
          </div>
        </div>
        <div className={`scroll-section${p.categoria === 'david' ? ' active' : ''}`} id="david">
          <h2 className="category-heading">
            Reyes y profetas
          </h2>
          <div className="names-grid">
{p.tarjetas('david')}
          </div>
        </div>
        <div className={`scroll-section${p.categoria === 'jesus' ? ' active' : ''}`} id="jesus">
          <h2 className="category-heading">
            Tiempo de Cristo
          </h2>
          <div className="names-grid">
{p.tarjetas('jesus')}
          </div>
        </div>
        <div className={`scroll-section${p.categoria === 'apostoles' ? ' active' : ''}`} id="apostoles">
          <h2 className="category-heading">
            Apóstoles e Iglesia
          </h2>
          <div className="names-grid">
{p.tarjetas('apostoles')}
          </div>
        </div>
        <div className="scripture float-animation">
          "Por lo cual Dios también le exaltó hasta lo sumo, y le dio un nombre que es sobre todo nombre, para que en el nombre de Jesús se doble toda rodilla de los que están en los cielos, y en la tierra, y debajo de la tierra; y toda lengua confiese que Jesucristo es el Señor, para gloria de Dios Padre."{" "}
          <span className="scripture-ref">
            Filipenses 2:9–11
          </span>
        </div>
        <div className={`scroll-section${p.categoria === 'todos' ? ' active' : ''}`} id="todos">
          <h2 className="category-heading">
            Todos los nombres bíblicos
          </h2>
          <div className="names-grid">
{p.tarjetas('todos')}
          </div>
        </div>
      </div>
    </>
  )
}
