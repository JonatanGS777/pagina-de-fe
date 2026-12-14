// Convertido de page/Época de Jesús/recursos-academicos.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
import type { EstadoRecursos } from './estado'

export function Contenido({ p }: { p: EstadoRecursos }) {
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
              Medidas y costumbres bíblicas
            </span>
          </nav>
        </div>
      </div>
      <section className="hero">
        <div className="container hero-content">
          <svg className="stall-svg" viewBox="0 0 300 180" aria-hidden="true">
            <path d="M20,50 L280,50 L260,20 L40,20 Z" fill="#b0602f" stroke="#2b2015" strokeWidth="1.5" />
            <path d="M40,20 L60,50 M80,20 L100,50 M120,20 L140,50 M160,20 L180,50 M200,20 L220,50 M240,20 L260,50" stroke="#e6d4ab" strokeWidth="6" opacity="0.85" />
            <line x1="30" y1="50" x2="30" y2="150" stroke="#4a3b28" strokeWidth="4" />
            <line x1="270" y1="50" x2="270" y2="150" stroke="#4a3b28" strokeWidth="4" />
            <rect x="20" y="130" width="260" height="14" fill="#4a3b28" />
            <line x1="150" y1="55" x2="150" y2="80" stroke="#9c7a3f" strokeWidth="2" />
            <line x1="120" y1="80" x2="180" y2="80" stroke="#9c7a3f" strokeWidth="2" />
            <path d="M120,80 L110,100 L130,100 Z" fill="none" stroke="#9c7a3f" strokeWidth="1.5" />
            <path d="M180,80 L170,100 L190,100 Z" fill="none" stroke="#9c7a3f" strokeWidth="1.5" />
            <line x1="110" y1="100" x2="130" y2="100" stroke="#9c7a3f" strokeWidth="1.5" />
            <line x1="170" y1="100" x2="190" y2="100" stroke="#9c7a3f" strokeWidth="1.5" />
            <circle cx="70" cy="115" r="7" fill="#9c7a3f" stroke="#2b2015" strokeWidth="1" />
            <circle cx="85" cy="120" r="7" fill="#9c7a3f" stroke="#2b2015" strokeWidth="1" />
            <circle cx="60" cy="122" r="7" fill="#9c7a3f" stroke="#2b2015" strokeWidth="1" />
            <rect x="215" y="105" width="40" height="22" fill="#e6d4ab" stroke="#2b2015" strokeWidth="1" />
            <line x1="220" y1="112" x2="250" y2="112" stroke="#2b2015" strokeWidth="1" />
            <line x1="220" y1="118" x2="245" y2="118" stroke="#2b2015" strokeWidth="1" />
          </svg>
          {" "}
          <span className="hero-tag">
            Levítico 19:36
          </span>
          <h1 className="hero-title">
            El mercado de Cafarnaúm
          </h1>
          <p className="hero-subtitle">
            Comprende las unidades de medida, las monedas, el tiempo y las costumbres culturales mencionadas en los Evangelios para entender mejor el contexto histórico de Jesús
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">
                50+
              </span>
              <span className="hero-stat-label">
                Medidas diferentes
              </span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">
                15
              </span>
              <span className="hero-stat-label">
                Tipos de monedas
              </span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">
                7
              </span>
              <span className="hero-stat-label">
                Fiestas principales
              </span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">
                4
              </span>
              <span className="hero-stat-label">
                Evangelios
              </span>
            </div>
          </div>
        </div>
      </section>
      <nav className="nav-tabs">
        <div className="container nav-tabs-container">
          <button className={`nav-tab${p.pestana === 'longitud' ? ' active' : ''}`} data-tab="longitud" onClick={() => p.elegir('longitud')} aria-pressed={p.pestana === 'longitud'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4Z" />
            </svg>
            <span>
              Medidas de longitud
            </span>
          </button>
          <button className={`nav-tab${p.pestana === 'peso' ? ' active' : ''}`} data-tab="peso" onClick={() => p.elegir('peso')} aria-pressed={p.pestana === 'peso'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v3" />
              <path d="m4 21 2.42-9.68a1 1 0 0 1 1-.76h9.16a1 1 0 0 1 1 .76L20 21" />
              <circle cx="12" cy="6" r="3" />
            </svg>
            <span>
              Pesos y medidas
            </span>
          </button>
          <button className={`nav-tab${p.pestana === 'capacidad' ? ' active' : ''}`} data-tab="capacidad" onClick={() => p.elegir('capacidad')} aria-pressed={p.pestana === 'capacidad'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 3h6" />
              <path d="M10 3v6.5L4.5 19a1 1 0 0 0 .9 1.5h13.2a1 1 0 0 0 .9-1.5L14 9.5V3" />
            </svg>
            <span>
              Capacidad
            </span>
          </button>
          <button className={`nav-tab${p.pestana === 'monedas' ? ' active' : ''}`} data-tab="monedas" onClick={() => p.elegir('monedas')} aria-pressed={p.pestana === 'monedas'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="8" cy="8" r="6" />
              <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
              <path d="M7 6h1v4" />
              <path d="m16.71 13.88.7.71-2.82 2.82" />
            </svg>
            <span>
              Monedas
            </span>
          </button>
          <button className={`nav-tab${p.pestana === 'tiempo' ? ' active' : ''}`} data-tab="tiempo" onClick={() => p.elegir('tiempo')} aria-pressed={p.pestana === 'tiempo'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M8 2v4M16 2v4M3 10h18" />
            </svg>
            <span>
              Tiempo y fiestas
            </span>
          </button>
          <button className={`nav-tab${p.pestana === 'costumbres' ? ' active' : ''}`} data-tab="costumbres" onClick={() => p.elegir('costumbres')} aria-pressed={p.pestana === 'costumbres'}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="8" r="3.5" />
              <path d="M2 21c0-3.5 3-5.5 7-5.5s7 2 7 5.5" />
              <path d="M16 8.5A3.5 3.5 0 1 1 16 5" />
              <path d="M15 15.5c3 .3 5 2.2 5 5.5" />
            </svg>
            <span>
              Costumbres
            </span>
          </button>
        </div>
      </nav>
      <main>
        <div className="container">
          <section className={`content-section${p.pestana === 'longitud' ? ' active' : ''}`} id="longitud">
            <h2 className="section-title">
              Medidas de longitud
            </h2>
            <div className="measures-grid">
              <div className="measure-card" style={p.v.aparecer('tarjeta-0', 20, 0.5, 0)} ref={p.v.observar('tarjeta-0')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                      <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
                      <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
                      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Codo
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: אַמָּה (ammah)
                </div>
                <p className="measure-description">
                  La medida más común en los tiempos bíblicos, basada en la distancia desde el codo hasta la punta de los dedos.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 45–50 cm (18–20 pulgadas)
                </div>
                <div className="measure-scripture">
                  "Y les decía: ¿Acaso se trae la antorcha para ponerla debajo del almud, o debajo de la cama? ¿No es para ponerla en el candelero?"
                  <div className="scripture-ref">
                    Marcos 4:21
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-1', 20, 0.5, 0)} ref={p.v.observar('tarjeta-1')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 11h-4a1 1 0 0 1-1-1V4a2 2 0 1 0-4 0v6.5" />
                      <path d="M2 13.5V12a2 2 0 0 1 2-2h1" />
                      <path d="M14 10V4a2 2 0 1 0-4 0" />
                      <path d="M6 20a2 2 0 0 0 2 2h8a4 4 0 0 0 4-4v-3a2 2 0 0 0-2-2h-6" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Palmo
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: זֶרֶת (zeret)
                </div>
                <p className="measure-description">
                  Medida basada en la distancia entre la punta del pulgar y el meñique con la mano extendida.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 22–23 cm (9 pulgadas)
                </div>
                <div className="measure-scripture">
                  "¿Y quién de vosotros podrá, por mucho que se afane, añadir a su estatura un codo?"
                  <div className="scripture-ref">
                    Mateo 6:27
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-2', 20, 0.5, 0)} ref={p.v.observar('tarjeta-2')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="13" cy="4" r="2" />
                      <path d="m6 22 3-9-4-3 3-5 4 2 3 4-2 4" />
                      <path d="M8 22l3-6" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Estadio
                  </div>
                </div>
                <div className="measure-hebrew">
                  Griego: στάδιον (stadion)
                </div>
                <p className="measure-description">
                  Medida de distancia griega adoptada en tiempos del Nuevo Testamento, usada para medir distancias largas.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 185 metros (607 pies)
                </div>
                <div className="measure-scripture">
                  "Y habían remado como veinticinco o treinta estadios, y vieron a Jesús que andaba sobre el mar"
                  <div className="scripture-ref">
                    Juan 6:19
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-3', 20, 0.5, 0)} ref={p.v.observar('tarjeta-3')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="6" cy="19" r="3" />
                      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                      <circle cx="18" cy="5" r="3" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Milla
                  </div>
                </div>
                <div className="measure-hebrew">
                  Latín: mille passus
                </div>
                <p className="measure-description">
                  Medida romana de distancia, equivalente a mil pasos de soldado romano.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 1480 metros (4850 pies)
                </div>
                <div className="measure-scripture">
                  "Y a cualquiera que te obligue a llevar carga una milla, ve con él dos."
                  <div className="scripture-ref">
                    Mateo 5:41
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-4', 20, 0.5, 0)} ref={p.v.observar('tarjeta-4')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 6.5C3 9 5 9 5 11.5S3 14 3 16.5 5 19 5 19" />
                      <path d="M13 6.5C13 9 15 9 15 11.5s-2 2.5-2 5 2 2.5 2 2.5" />
                      <path d="M9 4v3" />
                      <path d="M19 4v3" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Camino de sábado
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: דֶּרֶךְ שַׁבָּת (derekh shabbat)
                </div>
                <p className="measure-description">
                  Distancia máxima que se podía caminar en sábado según la tradición judía.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 1200 metros (2000 codos)
                </div>
                <div className="measure-scripture">
                  "Entonces volvieron a Jerusalén desde el monte que se llama del Olivar, el cual está cerca de Jerusalén, camino de un día de reposo."
                  <div className="scripture-ref">
                    Hechos 1:12
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-5', 20, 0.5, 0)} ref={p.v.observar('tarjeta-5')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="6" y="9" width="12" height="11" rx="3" />
                      <path d="M9 9V6a1 1 0 0 1 2 0v3" />
                      <path d="M12 9V5a1 1 0 0 1 2 0v4" />
                      <path d="M15 9V6a1 1 0 0 1 2 0v3" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Palmo menor
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: טֶפַח (tefach)
                </div>
                <p className="measure-description">
                  Medida basada en el ancho de la palma de la mano, equivalente a cuatro dedos juntos.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 7,5 cm (3 pulgadas)
                </div>
                <div className="measure-scripture">
                  "He aquí, diste a mis días término corto, y mi edad es como nada delante de ti"
                  <div className="scripture-ref">
                    Salmo 39:5
                  </div>
                </div>
              </div>
            </div>
            <div className="converter-section">
              <h3 className="converter-title">
                Convertidor de medidas de longitud
              </h3>
              <div className="converter-grid">
                <div className="converter-card">
                  <label className="converter-label">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4Z" />
                    </svg>
                    Codos
                  </label>
                  <input type="number" className="converter-input" id="codosInput" placeholder="Ingrese codos" value={p.valores.codos} onChange={(e) => p.cambiar('codos', e.target.value)} />
                  <div className="converter-result" id="codosResult">
{p.resultado('codos') ?? <>
                      = 0 metros
</>}
                  </div>
                </div>
                <div className="converter-card">
                  <label className="converter-label">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="13" cy="4" r="2" />
                      <path d="m6 22 3-9-4-3 3-5 4 2 3 4-2 4" />
                      <path d="M8 22l3-6" />
                    </svg>
                    Estadios
                  </label>
                  <input type="number" className="converter-input" id="estadiosInput" placeholder="Ingrese estadios" value={p.valores.estadios} onChange={(e) => p.cambiar('estadios', e.target.value)} />
                  <div className="converter-result" id="estadiosResult">
{p.resultado('estadios') ?? <>
                      = 0 metros
</>}
                  </div>
                </div>
                <div className="converter-card">
                  <label className="converter-label">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="6" cy="19" r="3" />
                      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                      <circle cx="18" cy="5" r="3" />
                    </svg>
                    Millas romanas
                  </label>
                  <input type="number" className="converter-input" id="millasInput" placeholder="Ingrese millas" value={p.valores.millas} onChange={(e) => p.cambiar('millas', e.target.value)} />
                  <div className="converter-result" id="millasResult">
{p.resultado('millas') ?? <>
                      = 0 metros
</>}
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className={`content-section${p.pestana === 'peso' ? ' active' : ''}`} id="peso">
            <h2 className="section-title">
              Pesos y medidas
            </h2>
            <div className="measures-grid">
              <div className="measure-card" style={p.v.aparecer('tarjeta-6', 20, 0.5, 0)} ref={p.v.observar('tarjeta-6')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="5" r="3" />
                      <path d="M6.5 8a2 2 0 0 0-2 1.6l-1.4 7A2 2 0 0 0 5 19h14a2 2 0 0 0 2-2.4l-1.5-7a2 2 0 0 0-2-1.6Z" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Talento
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: כִּכָּר (kikkar)
                </div>
                <p className="measure-description">
                  La unidad de peso más grande en los tiempos bíblicos, usada principalmente para metales preciosos.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 34 kg (75 libras)
                </div>
                <div className="measure-scripture">
                  "Por lo cual el reino de los cielos es semejante a un rey que quiso hacer cuentas con sus siervos. Y comenzando a hacer cuentas, le fue presentado uno que le debía diez mil talentos."
                  <div className="scripture-ref">
                    Mateo 18:23-24
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-7', 20, 0.5, 0)} ref={p.v.observar('tarjeta-7')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="8" cy="8" r="6" />
                      <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
                      <path d="M7 6h1v4" />
                      <path d="m16.71 13.88.7.71-2.82 2.82" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Mina
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: מָנֶה (maneh)
                </div>
                <p className="measure-description">
                  Unidad de peso intermedia, equivalente a 1/60 de talento, usada para comercio y transacciones.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 570 gramos (1,25 libras)
                </div>
                <div className="measure-scripture">
                  "Aconteció que volvió, después de recibir el reino; y mandó llamar ante él a aquellos siervos a los cuales había dado el dinero, para saber lo que había negociado cada uno."
                  <div className="scripture-ref">
                    Lucas 19:15
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-8', 20, 0.5, 0)} ref={p.v.observar('tarjeta-8')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 3h12l4 6-10 12L2 9Z" />
                      <path d="M2 9h20" />
                      <path d="M9 3 8 9l4 12 4-12-1-6" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Siclo
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: שֶׁקֶל (sheqel)
                </div>
                <p className="measure-description">
                  Unidad básica de peso para plata y oro, también usada como moneda en períodos posteriores.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 11,4 gramos (0,4 onzas)
                </div>
                <div className="measure-scripture">
                  "Cuando llegaron a Capernaúm, vinieron a Pedro los que cobraban las dos dracmas, y le dijeron: ¿Vuestro Maestro no paga las dos dracmas?"
                  <div className="scripture-ref">
                    Mateo 17:24
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-9', 20, 0.5, 0)} ref={p.v.observar('tarjeta-9')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
                      <path d="M16 8 2 22" />
                      <path d="M17.5 15H9" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Gera
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: גֵּרָה (gerah)
                </div>
                <p className="measure-description">
                  La unidad de peso más pequeña en el sistema hebreo, equivalente a 1/20 de siclo.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 0,57 gramos
                </div>
                <div className="measure-scripture">
                  "El siclo será de veinte geras. Veinte siclos, veinticinco siclos, y quince siclos, os servirán de mina."
                  <div className="scripture-ref">
                    Ezequiel 45:12
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-10', 20, 0.5, 0)} ref={p.v.observar('tarjeta-10')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v18" />
                      <path d="M15 8h4" />
                      <path d="M15 8l3-4 3 4-3 4Z" />
                      <path d="M8 21h8" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Libra romana
                  </div>
                </div>
                <div className="measure-hebrew">
                  Latín: libra
                </div>
                <p className="measure-description">
                  Unidad de peso romana adoptada en el período del Nuevo Testamento.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 327 gramos (11,5 onzas)
                </div>
                <div className="measure-scripture">
                  "Entonces María tomó una libra de perfume de nardo puro, de mucho precio, y ungió los pies de Jesús"
                  <div className="scripture-ref">
                    Juan 12:3
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-11', 20, 0.5, 0)} ref={p.v.observar('tarjeta-11')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3v18" />
                      <path d="M5 8h4" />
                      <path d="M15 8h4" />
                      <path d="M3 8l3-4 3 4-3 4Z" />
                      <path d="M15 8l3-4 3 4-3 4Z" />
                      <path d="M8 21h8" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Pim
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: פִּים (pim)
                </div>
                <p className="measure-description">
                  Unidad de peso usada principalmente para herramientas de hierro, equivalente a 2/3 de siclo.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 7,6 gramos
                </div>
                <div className="measure-scripture">
                  "Y el precio era un pim por las rejas de arado y por los azadones, y la tercera parte de un siclo por avivar las hachas y por componer las aguijadas."
                  <div className="scripture-ref">
                    1 Samuel 13:21
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className={`content-section${p.pestana === 'capacidad' ? ' active' : ''}`} id="capacidad">
            <h2 className="section-title">
              Medidas de capacidad
            </h2>
            <div className="measures-grid">
              <div className="measure-card" style={p.v.aparecer('tarjeta-12', 20, 0.5, 0)} ref={p.v.observar('tarjeta-12')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 2h6v3l2 3v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2-3Z" />
                      <path d="M7 12h10" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Bato
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: בַּת (bat)
                </div>
                <p className="measure-description">
                  Unidad principal para medir líquidos como aceite y vino en el Antiguo Testamento.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 22–37 litros (6–10 galones)
                </div>
                <div className="measure-scripture">
                  "Y tomó aceite en un vaso, y se lo derramó sobre la cabeza, y lo ungió y dijo: Así dice Jehová: Yo te he ungido por rey sobre Israel."
                  <div className="scripture-ref">
                    2 Reyes 9:3
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-13', 20, 0.5, 0)} ref={p.v.observar('tarjeta-13')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 20h10" />
                      <path d="M12 20v-8" />
                      <path d="M12 12a5 5 0 0 0 5-5V6h-1a5 5 0 0 0-5 5v1Z" />
                      <path d="M12 12a5 5 0 0 1-5-5V6h1a5 5 0 0 1 5 5v1Z" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Efa
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: אֵיפָה (eifah)
                </div>
                <p className="measure-description">
                  Unidad estándar para medir granos secos como trigo, cebada y otros cereales.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 22–37 litros (equivalente al bato)
                </div>
                <div className="measure-scripture">
                  "No haréis injusticia en juicio, en medida de tierra, en peso ni en otra medida. Balanzas justas, pesas justas y efa justo, e hin justo tendréis."
                  <div className="scripture-ref">
                    Levítico 19:35-36
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-14', 20, 0.5, 0)} ref={p.v.observar('tarjeta-14')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M8 3h8l-1 8a3 3 0 0 1-6 0Z" />
                      <path d="M12 14v7" />
                      <path d="M9 21h6" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Hin
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: הִין (hin)
                </div>
                <p className="measure-description">
                  Unidad para líquidos, equivalente a 1/6 de bato, usada para aceite y vino.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 3,7–6,2 litros (1–1,6 galones)
                </div>
                <div className="measure-scripture">
                  "Y tomarás flor de harina, y cocerás de ella doce tortas; cada torta será de dos décimas de efa."
                  <div className="scripture-ref">
                    Levítico 24:5
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-15', 20, 0.5, 0)} ref={p.v.observar('tarjeta-15')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 3h12l-1 12a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4Z" />
                      <path d="M9 21h6" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Log
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: לֹג (log)
                </div>
                <p className="measure-description">
                  La unidad más pequeña para líquidos, equivalente a 1/12 de hin.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 0,31 litros (10,5 onzas fluidas)
                </div>
                <div className="measure-scripture">
                  "Y tomará el sacerdote del log de aceite, y echará sobre la palma de su mano izquierda."
                  <div className="scripture-ref">
                    Levítico 14:15
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-16', 20, 0.5, 0)} ref={p.v.observar('tarjeta-16')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="14" r="7" />
                      <path d="M12 3c1 2-2 3-2 5" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Coro
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: כֹּר (kor)
                </div>
                <p className="measure-description">
                  La unidad más grande para granos secos, equivalente a 10 efas.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 220–370 litros (58–98 galones)
                </div>
                <div className="measure-scripture">
                  "Diez mujeres cocerán vuestro pan en un horno, y os devolverán vuestro pan por peso; y comeréis, y no os saciaréis."
                  <div className="scripture-ref">
                    Levítico 26:26
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-17', 20, 0.5, 0)} ref={p.v.observar('tarjeta-17')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 14a8 8 0 0 0 16 0" />
                      <path d="m19 5-7 7-2-2 7-7 2 2Z" />
                      <path d="M4 14h16" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Omer
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: עֹמֶר (omer)
                </div>
                <p className="measure-description">
                  Unidad para granos secos, equivalente a 1/10 de efa, usada para la ración diaria de maná.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 2,2–3,7 litros (0,6–1 galón)
                </div>
                <div className="measure-scripture">
                  "Y los hijos de Israel lo llamaron Maná; y era como semilla de culantro, blanco, y su sabor como de hojuelas con miel."
                  <div className="scripture-ref">
                    Éxodo 16:31
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className={`content-section${p.pestana === 'monedas' ? ' active' : ''}`} id="monedas">
            <h2 className="section-title">
              Monedas y dinero
            </h2>
            <div className="measures-grid">
              <div className="measure-card" style={p.v.aparecer('tarjeta-18', 20, 0.5, 0)} ref={p.v.observar('tarjeta-18')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="8" cy="8" r="6" />
                      <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
                      <path d="M7 6h1v4" />
                      <path d="m16.71 13.88.7.71-2.82 2.82" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Denario
                  </div>
                </div>
                <div className="measure-hebrew">
                  Latín: denarius
                </div>
                <p className="measure-description">
                  Moneda romana de plata que representaba el salario diario de un trabajador común.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}salario de un día de trabajo (aprox. 30–50 USD actuales)
                </div>
                <div className="measure-scripture">
                  "¿No te concertaste conmigo en un denario? Toma lo que es tuyo, y vete; pero quiero dar a este postrero, como a ti."
                  <div className="scripture-ref">
                    Mateo 20:13-14
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-19', 20, 0.5, 0)} ref={p.v.observar('tarjeta-19')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v10" />
                      <path d="M9 9.5c0-1 1-1.5 3-1.5s3 .5 3 1.5-1 1.5-3 1.5-3 .5-3 1.5 1 1.5 3 1.5 3-.5 3-1.5" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Dracma
                  </div>
                </div>
                <div className="measure-hebrew">
                  Griego: δραχμή (drachme)
                </div>
                <p className="measure-description">
                  Moneda griega de plata, equivalente en valor al denario romano.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente igual a un denario
                </div>
                <div className="measure-scripture">
                  "¿O qué mujer que tiene diez dracmas, si pierde una dracma, no enciende la lámpara, y barre la casa, y busca con diligencia hasta encontrarla?"
                  <div className="scripture-ref">
                    Lucas 15:8
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-20', 20, 0.5, 0)} ref={p.v.observar('tarjeta-20')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                      <path d="M4 12a8 8 0 0 1 14-5" />
                      <path d="M20 12a8 8 0 0 1-14 5" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Talento (moneda)
                  </div>
                </div>
                <div className="measure-hebrew">
                  Griego: τάλαντον (talanton)
                </div>
                <p className="measure-description">
                  La unidad monetaria más grande, equivalente a 6000 denarios.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 16 años de salario diario
                </div>
                <div className="measure-scripture">
                  "Entonces aquel siervo, postrado, le suplicaba, diciendo: Señor, ten paciencia conmigo, y yo te lo pagaré todo."
                  <div className="scripture-ref">
                    Mateo 18:26
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-21', 20, 0.5, 0)} ref={p.v.observar('tarjeta-21')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <text x="12" y="16" fontSize="10" textAnchor="middle" fill="currentColor" stroke="none">
                        1
                      </text>
                    </svg>
                  </div>
                  <div className="measure-name">
                    Cuadrante
                  </div>
                </div>
                <div className="measure-hebrew">
                  Latín: quadrans
                </div>
                <p className="measure-description">
                  Moneda romana pequeña de cobre, equivalente a 1/4 de as (asarion).
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 1/64 de denario
                </div>
                <div className="measure-scripture">
                  "De cierto te digo que no saldrás de allí, hasta que pagues el último cuadrante."
                  <div className="scripture-ref">
                    Mateo 5:26
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-22', 20, 0.5, 0)} ref={p.v.observar('tarjeta-22')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Blanca
                  </div>
                </div>
                <div className="measure-hebrew">
                  Griego: λεπτόν (lepton)
                </div>
                <p className="measure-description">
                  La moneda de menor valor en el sistema judío, equivalente a 1/2 cuadrante.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}la moneda más pequeña en circulación
                </div>
                <div className="measure-scripture">
                  "Y vino una viuda pobre, y echó dos blancas, que es un cuadrante."
                  <div className="scripture-ref">
                    Marcos 12:42
                  </div>
                </div>
              </div>
              <div className="measure-card" style={p.v.aparecer('tarjeta-23', 20, 0.5, 0)} ref={p.v.observar('tarjeta-23')}>
                <div className="measure-header">
                  <div className="measure-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="12" x="2" y="6" rx="2" />
                      <circle cx="12" cy="12" r="2" />
                      <path d="M6 12h.01M18 12h.01" />
                    </svg>
                  </div>
                  <div className="measure-name">
                    Siclo de plata
                  </div>
                </div>
                <div className="measure-hebrew">
                  Hebreo: שֶׁקֶל כֶּסֶף (sheqel kesef)
                </div>
                <p className="measure-description">
                  Moneda judía de plata, equivalente a cuatro denarios.
                </p>
                <div className="measure-equivalence">
                  <strong>
                    Equivalencia:
                  </strong>
                  {" "}aproximadamente 4 denarios
                </div>
                <div className="measure-scripture">
                  "Entonces Judas Iscariote, uno de los doce, fue a los principales sacerdotes para entregárselo. Ellos, al oírlo, se alegraron, y prometieron darle dinero."
                  <div className="scripture-ref">
                    Marcos 14:10-11
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className={`content-section${p.pestana === 'tiempo' ? ' active' : ''}`} id="tiempo">
            <h2 className="section-title">
              Tiempo y fiestas judías
            </h2>
            <div className="timeline-container">
              <div className="timeline-line" />
              <div className="timeline-item">
                <div className="timeline-date">
                  Nisán (mar.–abr.)
                </div>
                <div className="timeline-content">
                  <div className="timeline-card" style={p.v.aparecer('tarjeta-24', 20, 0.5, 0)} ref={p.v.observar('tarjeta-24')}>
                    <h3 className="timeline-title">
                      Pascua (Pesaj)
                    </h3>
                    <p>
                      Conmemora la liberación de Israel de Egipto. Jesús celebró la Última Cena durante esta festividad y fue crucificado durante la semana de Pascua.
                    </p>
                    <div className="measure-scripture">
                      "Y le dijeron: ¿Dónde quieres que preparemos para que comas la pascua?"
                      <div className="scripture-ref">
                        Lucas 22:9
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">
                  Iyar (abr.–may.)
                </div>
                <div className="timeline-content">
                  <div className="timeline-card" style={p.v.aparecer('tarjeta-25', 20, 0.5, 0)} ref={p.v.observar('tarjeta-25')}>
                    <h3 className="timeline-title">
                      Segunda Pascua
                    </h3>
                    <p>
                      Oportunidad para quienes no pudieron celebrar la Pascua en su tiempo debido a impureza ritual o viaje.
                    </p>
                    <div className="measure-scripture">
                      "Pero había algunos que estaban inmundos a causa de muerto, y no podían celebrar la pascua aquel día"
                      <div className="scripture-ref">
                        Números 9:6
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">
                  Siván (may.–jun.)
                </div>
                <div className="timeline-content">
                  <div className="timeline-card" style={p.v.aparecer('tarjeta-26', 20, 0.5, 0)} ref={p.v.observar('tarjeta-26')}>
                    <h3 className="timeline-title">
                      Pentecostés (Shavuot)
                    </h3>
                    <p>
                      La fiesta de las Semanas celebra la entrega de la Torá. Cincuenta días después de la Pascua, descendió el Espíritu Santo.
                    </p>
                    <div className="measure-scripture">
                      "Cuando llegó el día de Pentecostés, estaban todos unánimes juntos."
                      <div className="scripture-ref">
                        Hechos 2:1
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">
                  Tishri (sept.–oct.)
                </div>
                <div className="timeline-content">
                  <div className="timeline-card" style={p.v.aparecer('tarjeta-27', 20, 0.5, 0)} ref={p.v.observar('tarjeta-27')}>
                    <h3 className="timeline-title">
                      Año Nuevo (Rosh Hashaná)
                    </h3>
                    <p>
                      Comienzo del año civil judío, día de juicio y reflexión. Tiempo de arrepentimiento y preparación espiritual.
                    </p>
                    <div className="measure-scripture">
                      "En el mes séptimo, al primero del mes tendréis día de reposo, una conmemoración al son de trompetas"
                      <div className="scripture-ref">
                        Levítico 23:24
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">
                  Tishri (sept.–oct.)
                </div>
                <div className="timeline-content">
                  <div className="timeline-card" style={p.v.aparecer('tarjeta-28', 20, 0.5, 0)} ref={p.v.observar('tarjeta-28')}>
                    <h3 className="timeline-title">
                      Día de la Expiación (Yom Kippur)
                    </h3>
                    <p>
                      El día más sagrado del calendario judío, dedicado al ayuno y al arrepentimiento. El sumo sacerdote entraba en el lugar santísimo.
                    </p>
                    <div className="measure-scripture">
                      "Porque en este día se hará expiación por vosotros, y seréis limpios de todos vuestros pecados delante de Jehová."
                      <div className="scripture-ref">
                        Levítico 16:30
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">
                  Tishri (sept.–oct.)
                </div>
                <div className="timeline-content">
                  <div className="timeline-card" style={p.v.aparecer('tarjeta-29', 20, 0.5, 0)} ref={p.v.observar('tarjeta-29')}>
                    <h3 className="timeline-title">
                      Tabernáculos (Sukkot)
                    </h3>
                    <p>
                      La fiesta de las Cabañas recuerda el tiempo en el desierto. Jesús asistió a esta fiesta, según Juan 7.
                    </p>
                    <div className="measure-scripture">
                      "En el último y gran día de la fiesta, Jesús se puso en pie y alzó la voz, diciendo: Si alguno tiene sed, venga a mí y beba."
                      <div className="scripture-ref">
                        Juan 7:37
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">
                  Kislev (nov.–dic.)
                </div>
                <div className="timeline-content">
                  <div className="timeline-card" style={p.v.aparecer('tarjeta-30', 20, 0.5, 0)} ref={p.v.observar('tarjeta-30')}>
                    <h3 className="timeline-title">
                      Dedicación (Hanukkah)
                    </h3>
                    <p>
                      La fiesta de las Luces conmemora la rededicación del templo después de la profanación por Antíoco Epífanes.
                    </p>
                    <div className="measure-scripture">
                      "Celebrábase en Jerusalén la fiesta de la dedicación. Era invierno, y Jesús andaba en el templo por el pórtico de Salomón."
                      <div className="scripture-ref">
                        Juan 10:22-23
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="converter-section">
              <h3 className="converter-title">
                Horas del día en tiempos bíblicos
              </h3>
              <div className="cultural-grid">
                <div className="cultural-card" style={p.v.aparecer('tarjeta-31', 20, 0.5, 0)} ref={p.v.observar('tarjeta-31')}>
                  <div className="cultural-header">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
                    </svg>
                    <div className="cultural-title">
                      División del día
                    </div>
                  </div>
                  <div className="cultural-content">
                    <p className="cultural-description">
                      El día se dividía en 12 horas desde la salida hasta la puesta del sol, y la noche en 4 vigilias.
                    </p>
                    <div className="cultural-examples">
                      <h4>
                        Horas del día:
                      </h4>
                      <ul>
                        <li>
                          <strong>
                            Hora primera:
                          </strong>
                          {" "}6:00 a. m., amanecer
                        </li>
                        <li>
                          <strong>
                            Hora tercera:
                          </strong>
                          {" "}9:00 a. m., media mañana
                        </li>
                        <li>
                          <strong>
                            Hora sexta:
                          </strong>
                          {" "}12:00 p. m., mediodía
                        </li>
                        <li>
                          <strong>
                            Hora novena:
                          </strong>
                          {" "}3:00 p. m., media tarde
                        </li>
                        <li>
                          <strong>
                            Hora undécima:
                          </strong>
                          {" "}5:00 p. m., casi el atardecer
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="cultural-card" style={p.v.aparecer('tarjeta-32', 20, 0.5, 0)} ref={p.v.observar('tarjeta-32')}>
                  <div className="cultural-header">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                    </svg>
                    <div className="cultural-title">
                      Vigilias de la noche
                    </div>
                  </div>
                  <div className="cultural-content">
                    <p className="cultural-description">
                      La noche se dividía en cuatro vigilias para los guardias del templo y las ciudades.
                    </p>
                    <div className="cultural-examples">
                      <h4>
                        Las cuatro vigilias:
                      </h4>
                      <ul>
                        <li>
                          <strong>
                            Primera vigilia:
                          </strong>
                          {" "}6:00 p. m.–9:00 p. m.
                        </li>
                        <li>
                          <strong>
                            Segunda vigilia:
                          </strong>
                          {" "}9:00 p. m.–12:00 a. m.
                        </li>
                        <li>
                          <strong>
                            Tercera vigilia:
                          </strong>
                          {" "}12:00 a. m.–3:00 a. m.
                        </li>
                        <li>
                          <strong>
                            Cuarta vigilia:
                          </strong>
                          {" "}3:00 a. m.–6:00 a. m.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className={`content-section${p.pestana === 'costumbres' ? ' active' : ''}`} id="costumbres">
            <h2 className="section-title">
              Costumbres y tradiciones
            </h2>
            <div className="cultural-grid">
              <div className="cultural-card" style={p.v.aparecer('tarjeta-33', 20, 0.5, 0)} ref={p.v.observar('tarjeta-33')}>
                <div className="cultural-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 14a8 8 0 0 1 16 0v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" />
                    <path d="M12 6c-2 0-3 1.5-3 1.5" />
                  </svg>
                  <div className="cultural-title">
                    Comidas y banquetes
                  </div>
                </div>
                <div className="cultural-content">
                  <p className="cultural-description">
                    Las comidas tenían gran significado social y religioso. Los banquetes eran ocasiones para enseñar y establecer relaciones.
                  </p>
                  <div className="cultural-examples">
                    <h4>
                      Costumbres alimentarias:
                    </h4>
                    <ul>
                      <li>
                        Pan como alimento básico diario
                      </li>
                      <li>
                        Pescado común en Galilea
                      </li>
                      <li>
                        Aceitunas y aceite de oliva
                      </li>
                      <li>
                        Vino diluido con agua
                      </li>
                      <li>
                        Miel como endulzante principal
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="cultural-card" style={p.v.aparecer('tarjeta-34', 20, 0.5, 0)} ref={p.v.observar('tarjeta-34')}>
                <div className="cultural-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                  <div className="cultural-title">
                    Vida familiar
                  </div>
                </div>
                <div className="cultural-content">
                  <p className="cultural-description">
                    La familia extendida era la unidad básica de la sociedad. Los roles estaban claramente definidos por tradición.
                  </p>
                  <div className="cultural-examples">
                    <h4>
                      Estructura familiar:
                    </h4>
                    <ul>
                      <li>
                        Padre como cabeza del hogar
                      </li>
                      <li>
                        Matrimonios arreglados por familias
                      </li>
                      <li>
                        Hijos como bendición divina
                      </li>
                      <li>
                        Respeto a los ancianos
                      </li>
                      <li>
                        Hospitalidad sagrada
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="cultural-card" style={p.v.aparecer('tarjeta-35', 20, 0.5, 0)} ref={p.v.observar('tarjeta-35')}>
                <div className="cultural-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 18v-7" />
                    <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
                    <path d="M14 18v-7" />
                    <path d="M18 18v-7" />
                    <path d="M3 22h18" />
                    <path d="M6 18v-7" />
                  </svg>
                  <div className="cultural-title">
                    Vida religiosa
                  </div>
                </div>
                <div className="cultural-content">
                  <p className="cultural-description">
                    La religión permeaba todos los aspectos de la vida diaria, desde las oraciones hasta las comidas.
                  </p>
                  <div className="cultural-examples">
                    <h4>
                      Prácticas religiosas:
                    </h4>
                    <ul>
                      <li>
                        Oración tres veces al día
                      </li>
                      <li>
                        Guardar el sábado
                      </li>
                      <li>
                        Peregrinaciones al templo
                      </li>
                      <li>
                        Estudio de la Torá
                      </li>
                      <li>
                        Rituales de purificación
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="cultural-card" style={p.v.aparecer('tarjeta-36', 20, 0.5, 0)} ref={p.v.observar('tarjeta-36')}>
                <div className="cultural-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                    <path d="M4 12a8 8 0 0 1 14-5" />
                    <path d="M20 12a8 8 0 0 1-14 5" />
                  </svg>
                  <div className="cultural-title">
                    Hospitalidad
                  </div>
                </div>
                <div className="cultural-content">
                  <p className="cultural-description">
                    La hospitalidad era un deber sagrado y una virtud fundamental en la cultura del Medio Oriente.
                  </p>
                  <div className="cultural-examples">
                    <h4>
                      Códigos de hospitalidad:
                    </h4>
                    <ul>
                      <li>
                        Lavar los pies de los huéspedes
                      </li>
                      <li>
                        Ofrecer la mejor comida disponible
                      </li>
                      <li>
                        Proteger a los visitantes
                      </li>
                      <li>
                        Acompañar al partir
                      </li>
                      <li>
                        No preguntar el propósito del viaje
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="cultural-card" style={p.v.aparecer('tarjeta-37', 20, 0.5, 0)} ref={p.v.observar('tarjeta-37')}>
                <div className="cultural-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                    <path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
                  </svg>
                  <div className="cultural-title">
                    Educación
                  </div>
                </div>
                <div className="cultural-content">
                  <p className="cultural-description">
                    La educación se centraba en la Torá y las tradiciones. Los niños aprendían principalmente en el hogar y la sinagoga.
                  </p>
                  <div className="cultural-examples">
                    <h4>
                      Sistema educativo:
                    </h4>
                    <ul>
                      <li>
                        Padres como primeros maestros
                      </li>
                      <li>
                        Memorización de las Escrituras
                      </li>
                      <li>
                        Aprendizaje de oficios familiares
                      </li>
                      <li>
                        Discipulado con rabinos
                      </li>
                      <li>
                        Educación limitada para mujeres
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="cultural-card" style={p.v.aparecer('tarjeta-38', 20, 0.5, 0)} ref={p.v.observar('tarjeta-38')}>
                <div className="cultural-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
                    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-2.82-2.82l2.4-2.4a5 5 0 0 1 7.07 0L21 9" />
                    <path d="m21 3-2 2" />
                    <path d="m3 3 2 2" />
                    <path d="M3 3h4v4" />
                  </svg>
                  <div className="cultural-title">
                    Comercio y trabajo
                  </div>
                </div>
                <div className="cultural-content">
                  <p className="cultural-description">
                    El comercio era vital para la economía. Los oficios se transmitían de padres a hijos.
                  </p>
                  <div className="cultural-examples">
                    <h4>
                      Actividades económicas:
                    </h4>
                    <ul>
                      <li>
                        Agricultura como base económica
                      </li>
                      <li>
                        Pesca en el mar de Galilea
                      </li>
                      <li>
                        Carpintería y construcción
                      </li>
                      <li>
                        Comercio en los mercados
                      </li>
                      <li>
                        Pastoreo de ovejas y cabras
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <section className="biblical-quote">
        <div className="container">
          <p className="quote-text">
            "Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas."
          </p>
          <p className="quote-reference">
            Mateo 6:33
          </p>
        </div>
      </section>
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-col">
              <h4>
                Ministerio EMD
              </h4>
              <p>
                Esta página presenta las medidas, pesos, monedas y costumbres mencionadas en los Evangelios, ayudando a comprender mejor el contexto cultural e histórico de los tiempos de Jesús.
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
                  <a href="/page/Época de Jesús/contexto-historico.html">
                    Contexto histórico
                  </a>
                </li>
                <li>
                  <a href="/page/Época de Jesús/grupos-religiosos.html">
                    Grupos religiosos
                  </a>
                </li>
                <li>
                  <a href="/page/Época de Jesús/apologia-cristiana.html">
                    Apología cristiana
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
                Nota importante
              </h4>
              <ul>
                <li>
                  Las equivalencias presentadas son aproximadas, basadas en investigaciones arqueológicas e históricas; podían variar entre regiones y períodos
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
