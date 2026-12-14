// Convertido de page/Época de Jesús/estudio-contemporaneo.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
import type { EstadoEstudio } from './estado'

export function Contenido({ p }: { p: EstadoEstudio }) {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <svg className="star-svg" viewBox="0 0 400 200" aria-hidden="true">
            <circle cx="60" cy="150" r="1.4" fill="#e8d9a8" opacity="0.7" />
            <circle cx="100" cy="60" r="1.6" fill="#e8d9a8" opacity="0.8" />
            <circle cx="150" cy="110" r="1.8" fill="#e8d9a8" opacity="0.85" />
            <circle cx="200" cy="40" r="2.2" fill="#f5ecc9" opacity="0.95" />
            <circle cx="250" cy="95" r="1.6" fill="#e8d9a8" opacity="0.8" />
            <circle cx="300" cy="55" r="1.4" fill="#e8d9a8" opacity="0.7" />
            <circle cx="340" cy="130" r="1.8" fill="#e8d9a8" opacity="0.85" />
            <path d="M60,150 L100,60 L150,110 L200,40 L250,95 L300,55 L340,130" fill="none" stroke="#6b7aa8" strokeWidth="0.8" opacity="0.55" />
            <circle cx="200" cy="40" r="6" fill="none" stroke="#f5ecc9" strokeWidth="1" opacity="0.6" />
            <circle cx="200" cy="40" r="10" fill="none" stroke="#f5ecc9" strokeWidth="0.6" opacity="0.35" />
            <circle cx="30" cy="30" r="1" fill="#e8d9a8" opacity="0.4" />
            <circle cx="370" cy="20" r="1" fill="#e8d9a8" opacity="0.4" />
            <circle cx="20" cy="100" r="1" fill="#e8d9a8" opacity="0.5" />
            <circle cx="380" cy="170" r="1" fill="#e8d9a8" opacity="0.4" />
            <circle cx="130" cy="20" r="1" fill="#e8d9a8" opacity="0.4" />
          </svg>
          {" "}
          <span className="hero-tag">
            Números 24:17
          </span>
          <h1 className="hero-title">
            El linaje de Cristo
          </h1>
          <p className="hero-subtitle">
            Un estudio contemporáneo de las profecías y su cumplimiento: la constelación mesiánica que atraviesa las Escrituras
          </p>
        </div>
        <div className="scroll-indicator" onClick={p.irALinea}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </section>
      <main className="timeline-container">
        <div className="timeline-intro">
          <h2>
            La historia del linaje mesiánico
          </h2>
          <p>
            Descubre cómo Dios orquestó a través de los siglos el cumplimiento de sus promesas mesiánicas, desde Adán hasta Cristo.
          </p>
        </div>
        <div className={`timeline-item${p.v.visto('linea-0') ? ' visible' : ''}${p.expandido(0) ? ' expanded' : ''}`} ref={p.v.observar('linea-0')}>
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-card-header">
              <div className="timeline-period">
                ~ 4000 a. C.
              </div>
              <h3 className="timeline-title">
                La promesa original
              </h3>
            </div>
            <div className="timeline-card-content">
              <p className="timeline-description">
                Después de la caída, Dios pronuncia la primera promesa mesiánica, estableciendo el conflicto entre la simiente de la mujer y la simiente de la serpiente.
              </p>
              <div className="timeline-verses">
                <div className="timeline-verse">
                  "Y pondré enemistad entre ti y la mujer, y entre tu simiente y la simiente suya; ésta te herirá en la cabeza, y tú le herirás en el calcañar."
                </div>
                <div className="timeline-verse-ref">
                  Génesis 3:15
                </div>
              </div>
              <button className="expand-btn" onClick={() => p.alternarExpandido(0)} aria-expanded={p.expandido(0)}>
{p.expandido(0) ? <>Leer menos <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m18 15-6-6-6 6" /></svg></> : <>Leer más <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m6 9 6 6 6-6" /></svg></>}
              </button>
              <div className="timeline-details">
                <p>
                  Esta promesa, conocida como el «protoevangelio», establece el fundamento de toda la historia redentora. La «simiente de la mujer» se refiere proféticamente a Cristo, quien nacería de una virgen sin intervención humana masculina.
                </p>
                <div className="timeline-connections">
                  <span className="connection-tag">
                    Promesa primitiva
                  </span>
                  <span className="connection-tag">
                    Conflicto cósmico
                  </span>
                  <span className="connection-tag">
                    Nacimiento virginal
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`timeline-item${p.v.visto('linea-1') ? ' visible' : ''}${p.expandido(1) ? ' expanded' : ''}`} ref={p.v.observar('linea-1')}>
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-card-header">
              <div className="timeline-period">
                ~ 2000 a. C.
              </div>
              <h3 className="timeline-title">
                El pacto abrahámico
              </h3>
            </div>
            <div className="timeline-card-content">
              <p className="timeline-description">
                Dios establece su pacto con Abraham, prometiendo que en su simiente serían benditas todas las familias de la tierra.
              </p>
              <div className="timeline-verses">
                <div className="timeline-verse">
                  "En tu simiente serán benditas todas las naciones de la tierra, por cuanto obedeciste a mi voz."
                </div>
                <div className="timeline-verse-ref">
                  Génesis 22:18
                </div>
              </div>
              <button className="expand-btn" onClick={() => p.alternarExpandido(1)} aria-expanded={p.expandido(1)}>
{p.expandido(1) ? <>Leer menos <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m18 15-6-6-6 6" /></svg></> : <>Leer más <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m6 9 6 6 6-6" /></svg></>}
              </button>
              <div className="timeline-details">
                <p>
                  El pacto con Abraham especifica que el Mesías vendría de su linaje. Pablo aclara en Gálatas 3:16 que esta «simiente» se refiere específicamente a Cristo. El sacrificio de Isaac prefigura el sacrificio del Hijo unigénito de Dios.
                </p>
                <div className="timeline-connections">
                  <span className="connection-tag">
                    Pacto eterno
                  </span>
                  <span className="connection-tag">
                    Bendición universal
                  </span>
                  <span className="connection-tag">
                    Tipo de Cristo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`timeline-item${p.v.visto('linea-2') ? ' visible' : ''}${p.expandido(2) ? ' expanded' : ''}`} ref={p.v.observar('linea-2')}>
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-card-header">
              <div className="timeline-period">
                ~ 1800 a. C.
              </div>
              <h3 className="timeline-title">
                La profecía de Judá
              </h3>
            </div>
            <div className="timeline-card-content">
              <p className="timeline-description">
                Jacob bendice a sus hijos, especificando que el cetro no se apartaría de Judá hasta que viniera Siloh (el Mesías).
              </p>
              <div className="timeline-verses">
                <div className="timeline-verse">
                  "No será quitado el cetro de Judá, ni el legislador de entre sus pies, hasta que venga Siloh; y a él se congregarán los pueblos."
                </div>
                <div className="timeline-verse-ref">
                  Génesis 49:10
                </div>
              </div>
              <button className="expand-btn" onClick={() => p.alternarExpandido(2)} aria-expanded={p.expandido(2)}>
{p.expandido(2) ? <>Leer menos <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m18 15-6-6-6 6" /></svg></> : <>Leer más <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m6 9 6 6 6-6" /></svg></>}
              </button>
              <div className="timeline-details">
                <p>
                  Esta profecía establece que el Mesías vendría de la tribu de Judá y tendría autoridad real. «Siloh» significa «paz» o «aquel a quien pertenece», y se refiere al Príncipe de Paz que reinaría eternamente.
                </p>
                <div className="timeline-connections">
                  <span className="connection-tag">
                    Tribu real
                  </span>
                  <span className="connection-tag">
                    Autoridad mesiánica
                  </span>
                  <span className="connection-tag">
                    Paz eterna
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`timeline-item${p.v.visto('linea-3') ? ' visible' : ''}${p.expandido(3) ? ' expanded' : ''}`} ref={p.v.observar('linea-3')}>
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-card-header">
              <div className="timeline-period">
                ~ 1000 a. C.
              </div>
              <h3 className="timeline-title">
                El pacto con David
              </h3>
            </div>
            <div className="timeline-card-content">
              <p className="timeline-description">
                Dios promete a David que su trono sería establecido para siempre y que de su descendencia vendría el Rey eterno.
              </p>
              <div className="timeline-verses">
                <div className="timeline-verse">
                  "Y será afirmada tu casa y tu reino para siempre delante de tu rostro, y tu trono será estable eternamente."
                </div>
                <div className="timeline-verse-ref">
                  2 Samuel 7:16
                </div>
              </div>
              <button className="expand-btn" onClick={() => p.alternarExpandido(3)} aria-expanded={p.expandido(3)}>
{p.expandido(3) ? <>Leer menos <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m18 15-6-6-6 6" /></svg></> : <>Leer más <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m6 9 6 6 6-6" /></svg></>}
              </button>
              <div className="timeline-details">
                <p>
                  El pacto davídico establece específicamente la casa real de la cual vendría el Mesías. Jesús es llamado «Hijo de David» múltiples veces en el Nuevo Testamento, cumpliendo esta promesa.
                </p>
                <div className="timeline-connections">
                  <span className="connection-tag">
                    Reino eterno
                  </span>
                  <span className="connection-tag">
                    Linaje real
                  </span>
                  <span className="connection-tag">
                    Hijo de David
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`timeline-item${p.v.visto('linea-4') ? ' visible' : ''}${p.expandido(4) ? ' expanded' : ''}`} ref={p.v.observar('linea-4')}>
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-card-header">
              <div className="timeline-period">
                ~ 700 a. C.
              </div>
              <h3 className="timeline-title">
                Emanuel y el siervo sufriente
              </h3>
            </div>
            <div className="timeline-card-content">
              <p className="timeline-description">
                Isaías profetiza sobre el nacimiento virginal de Emanuel y describe detalladamente al Siervo sufriente que cargaría nuestros pecados.
              </p>
              <div className="timeline-verses">
                <div className="timeline-verse">
                  "Por tanto, el Señor mismo os dará señal: He aquí que la virgen concebirá, y dará a luz un hijo, y llamará su nombre Emanuel."
                </div>
                <div className="timeline-verse-ref">
                  Isaías 7:14
                </div>
              </div>
              <button className="expand-btn" onClick={() => p.alternarExpandido(4)} aria-expanded={p.expandido(4)}>
{p.expandido(4) ? <>Leer menos <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m18 15-6-6-6 6" /></svg></> : <>Leer más <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m6 9 6 6 6-6" /></svg></>}
              </button>
              <div className="timeline-details">
                <p>
                  Isaías proporciona las profecías más detalladas sobre el Mesías, incluidos su nacimiento virginal, su reino eterno y, especialmente, su obra redentora como el Siervo sufriente en el capítulo 53.
                </p>
                <div className="timeline-connections">
                  <span className="connection-tag">
                    Nacimiento virginal
                  </span>
                  <span className="connection-tag">
                    Dios con nosotros
                  </span>
                  <span className="connection-tag">
                    Sacrificio expiatorio
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`timeline-item${p.v.visto('linea-5') ? ' visible' : ''}${p.expandido(5) ? ' expanded' : ''}`} ref={p.v.observar('linea-5')}>
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-card-header">
              <div className="timeline-period">
                ~ 700 a. C.
              </div>
              <h3 className="timeline-title">
                El lugar del nacimiento
              </h3>
            </div>
            <div className="timeline-card-content">
              <p className="timeline-description">
                Miqueas profetiza específicamente que el Mesías nacería en Belén, la ciudad de David.
              </p>
              <div className="timeline-verses">
                <div className="timeline-verse">
                  "Pero tú, Belén Efrata, pequeña para estar entre las familias de Judá, de ti me saldrá el que será Señor en Israel; y sus salidas son desde el principio, desde los días de la eternidad."
                </div>
                <div className="timeline-verse-ref">
                  Miqueas 5:2
                </div>
              </div>
              <button className="expand-btn" onClick={() => p.alternarExpandido(5)} aria-expanded={p.expandido(5)}>
{p.expandido(5) ? <>Leer menos <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m18 15-6-6-6 6" /></svg></> : <>Leer más <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m6 9 6 6 6-6" /></svg></>}
              </button>
              <div className="timeline-details">
                <p>
                  Esta profecía es tan específica que los escribas la citaron a Herodes cuando los magos preguntaron dónde había nacido el rey de los judíos. Nótese la referencia a la eternidad del Mesías.
                </p>
                <div className="timeline-connections">
                  <span className="connection-tag">
                    Ubicación específica
                  </span>
                  <span className="connection-tag">
                    Ciudad de David
                  </span>
                  <span className="connection-tag">
                    Eternidad del Mesías
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`timeline-item${p.v.visto('linea-6') ? ' visible' : ''}${p.expandido(6) ? ' expanded' : ''}`} ref={p.v.observar('linea-6')}>
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-card-header">
              <div className="timeline-period">
                Durante el cautiverio
              </div>
              <h3 className="timeline-title">
                Preservación del linaje
              </h3>
            </div>
            <div className="timeline-card-content">
              <p className="timeline-description">
                A través de períodos de cautiverio y restauración, Dios preservó meticulosamente los registros genealógicos del linaje mesiánico.
              </p>
              <div className="timeline-verses">
                <div className="timeline-verse">
                  "Libro de la genealogía de Jesucristo, hijo de David, hijo de Abraham."
                </div>
                <div className="timeline-verse-ref">
                  Mateo 1:1
                </div>
              </div>
              <button className="expand-btn" onClick={() => p.alternarExpandido(6)} aria-expanded={p.expandido(6)}>
{p.expandido(6) ? <>Leer menos <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m18 15-6-6-6 6" /></svg></> : <>Leer más <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m6 9 6 6 6-6" /></svg></>}
              </button>
              <div className="timeline-details">
                <p>
                  Las genealogías de Mateo y Lucas demuestran que Jesús tenía derecho legal y natural al trono de David. Mateo traza el linaje legal a través de José, mientras Lucas probablemente sigue el linaje de María.
                </p>
                <div className="timeline-connections">
                  <span className="connection-tag">
                    Preservación divina
                  </span>
                  <span className="connection-tag">
                    Derecho legal
                  </span>
                  <span className="connection-tag">
                    Cumplimiento exacto
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`timeline-item${p.v.visto('linea-7') ? ' visible' : ''}${p.expandido(7) ? ' expanded' : ''}`} ref={p.v.observar('linea-7')}>
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-card-header">
              <div className="timeline-period">
                ~ 6–4 a. C.
              </div>
              <h3 className="timeline-title">
                El cumplimiento en Cristo
              </h3>
            </div>
            <div className="timeline-card-content">
              <p className="timeline-description">
                Todas las promesas y profecías encuentran su cumplimiento perfecto en Jesucristo, nacido de la virgen María en Belén de Judea.
              </p>
              <div className="timeline-verses">
                <div className="timeline-verse">
                  "Todo esto aconteció para que se cumpliese lo dicho por el Señor por medio del profeta, cuando dijo: He aquí, una virgen concebirá y dará a luz un hijo, y llamarás su nombre Emanuel."
                </div>
                <div className="timeline-verse-ref">
                  Mateo 1:22-23
                </div>
              </div>
              <button className="expand-btn" onClick={() => p.alternarExpandido(7)} aria-expanded={p.expandido(7)}>
{p.expandido(7) ? <>Leer menos <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m18 15-6-6-6 6" /></svg></> : <>Leer más <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="chev"><path d="m6 9 6 6 6-6" /></svg></>}
              </button>
              <div className="timeline-details">
                <p>
                  El nacimiento de Jesús marca el cumplimiento de siglos de promesas proféticas. Cada detalle (desde su linaje hasta el lugar de su nacimiento) confirma que él es el Mesías prometido.
                </p>
                <div className="timeline-connections">
                  <span className="connection-tag">
                    Cumplimiento perfecto
                  </span>
                  <span className="connection-tag">
                    Mesías prometido
                  </span>
                  <span className="connection-tag">
                    Dios hecho hombre
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <section className="prophecies-section">
        <div className="container">
          <div className="prophecies-intro">
            <h2>
              Profecías del Antiguo Testamento cumplidas en Cristo
            </h2>
            <p>
Exactamente 100 profecías específicas del Antiguo Testamento que encuentran su cumplimiento perfecto en Jesucristo.
            </p>
          </div>
          <div className="prophecy-categories">
            <div className="category-tabs">
              <button className={`tab-btn${p.categoria === 'nacimiento' ? ' active' : ''}`} data-category="nacimiento" onClick={() => p.elegir('nacimiento')} aria-pressed={p.categoria === 'nacimiento'}>
                Nacimiento
              </button>
              <button className={`tab-btn${p.categoria === 'ministerio' ? ' active' : ''}`} data-category="ministerio" onClick={() => p.elegir('ministerio')} aria-pressed={p.categoria === 'ministerio'}>
                Ministerio
              </button>
              <button className={`tab-btn${p.categoria === 'sufrimiento' ? ' active' : ''}`} data-category="sufrimiento" onClick={() => p.elegir('sufrimiento')} aria-pressed={p.categoria === 'sufrimiento'}>
                Sufrimiento
              </button>
              <button className={`tab-btn${p.categoria === 'resurreccion' ? ' active' : ''}`} data-category="resurreccion" onClick={() => p.elegir('resurreccion')} aria-pressed={p.categoria === 'resurreccion'}>
                Resurrección
              </button>
              <button className={`tab-btn${p.categoria === 'caracter' ? ' active' : ''}`} data-category="caracter" onClick={() => p.elegir('caracter')} aria-pressed={p.categoria === 'caracter'}>
                Carácter
              </button>
              <button className={`tab-btn${p.categoria === 'reino' ? ' active' : ''}`} data-category="reino" onClick={() => p.elegir('reino')} aria-pressed={p.categoria === 'reino'}>
                Reino
              </button>
            </div>
            <div className={`prophecy-grid${p.categoria === 'nacimiento' ? ' active' : ''}`} data-category="nacimiento">
              <div className="prophecy-card" style={p.v.aparecer('profecia-0', 24, 0.6, (0 % 4) * 60)} ref={p.v.observar('profecia-0')}>
                <div className="prophecy-number">
                  1
                </div>
                <h4>
                  Simiente de la mujer
                </h4>
                <div className="prophecy-reference">
                  Génesis 3:15
                </div>
                <div className="prophecy-fulfillment">
                  Gálatas 4:4
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-1', 24, 0.6, (1 % 4) * 60)} ref={p.v.observar('profecia-1')}>
                <div className="prophecy-number">
                  2
                </div>
                <h4>
                  Descendiente de Abraham
                </h4>
                <div className="prophecy-reference">
                  Génesis 12:3
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 1:1
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-2', 24, 0.6, (2 % 4) * 60)} ref={p.v.observar('profecia-2')}>
                <div className="prophecy-number">
                  3
                </div>
                <h4>
                  Descendiente de Isaac
                </h4>
                <div className="prophecy-reference">
                  Génesis 17:19
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 3:34
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-3', 24, 0.6, (3 % 4) * 60)} ref={p.v.observar('profecia-3')}>
                <div className="prophecy-number">
                  4
                </div>
                <h4>
                  Descendiente de Jacob
                </h4>
                <div className="prophecy-reference">
                  Números 24:17
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 3:34
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-4', 24, 0.6, (4 % 4) * 60)} ref={p.v.observar('profecia-4')}>
                <div className="prophecy-number">
                  5
                </div>
                <h4>
                  De la tribu de Judá
                </h4>
                <div className="prophecy-reference">
                  Génesis 49:10
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 3:33
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-5', 24, 0.6, (5 % 4) * 60)} ref={p.v.observar('profecia-5')}>
                <div className="prophecy-number">
                  6
                </div>
                <h4>
                  Heredero del trono de David
                </h4>
                <div className="prophecy-reference">
                  Isaías 9:7
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 1:32-33
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-6', 24, 0.6, (6 % 4) * 60)} ref={p.v.observar('profecia-6')}>
                <div className="prophecy-number">
                  7
                </div>
                <h4>
                  Nacimiento virginal
                </h4>
                <div className="prophecy-reference">
                  Isaías 7:14
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 1:23
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-7', 24, 0.6, (7 % 4) * 60)} ref={p.v.observar('profecia-7')}>
                <div className="prophecy-number">
                  8
                </div>
                <h4>
                  Nacido en Belén
                </h4>
                <div className="prophecy-reference">
                  Miqueas 5:2
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 2:1
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-8', 24, 0.6, (8 % 4) * 60)} ref={p.v.observar('profecia-8')}>
                <div className="prophecy-number">
                  9
                </div>
                <h4>
                  La matanza de los inocentes
                </h4>
                <div className="prophecy-reference">
                  Jeremías 31:15
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 2:16-18
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-9', 24, 0.6, (9 % 4) * 60)} ref={p.v.observar('profecia-9')}>
                <div className="prophecy-number">
                  10
                </div>
                <h4>
                  Huida a Egipto
                </h4>
                <div className="prophecy-reference">
                  Oseas 11:1
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 2:14-15
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-10', 24, 0.6, (10 % 4) * 60)} ref={p.v.observar('profecia-10')}>
                <div className="prophecy-number">
                  11
                </div>
                <h4>
                  Llamado de Nazaret
                </h4>
                <div className="prophecy-reference">
                  Isaías 11:1
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 2:23
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-11', 24, 0.6, (11 % 4) * 60)} ref={p.v.observar('profecia-11')}>
                <div className="prophecy-number">
                  12
                </div>
                <h4>
                  Precedido por un precursor
                </h4>
                <div className="prophecy-reference">
                  Isaías 40:3
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 3:1-2
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-12', 24, 0.6, (12 % 4) * 60)} ref={p.v.observar('profecia-12')}>
                <div className="prophecy-number">
                  13
                </div>
                <h4>
                  Ungido con el Espíritu
                </h4>
                <div className="prophecy-reference">
                  Isaías 11:2
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 3:16-17
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-13', 24, 0.6, (13 % 4) * 60)} ref={p.v.observar('profecia-13')}>
                <div className="prophecy-number">
                  14
                </div>
                <h4>
                  Tiempo de su ministerio
                </h4>
                <div className="prophecy-reference">
                  Daniel 9:25
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 3:1
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-14', 24, 0.6, (14 % 4) * 60)} ref={p.v.observar('profecia-14')}>
                <div className="prophecy-number">
                  15
                </div>
                <h4>
                  Nacido cuando el cetro se apartó
                </h4>
                <div className="prophecy-reference">
                  Génesis 49:10
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 2:1-7
                </div>
              </div>
            </div>
            <div className={`prophecy-grid${p.categoria === 'ministerio' ? ' active' : ''}`} data-category="ministerio">
              <div className="prophecy-card" style={p.v.aparecer('profecia-15', 24, 0.6, (15 % 4) * 60)} ref={p.v.observar('profecia-15')}>
                <div className="prophecy-number">
                  16
                </div>
                <h4>
                  Ministerio en Galilea
                </h4>
                <div className="prophecy-reference">
                  Isaías 9:1-2
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 4:12-16
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-16', 24, 0.6, (16 % 4) * 60)} ref={p.v.observar('profecia-16')}>
                <div className="prophecy-number">
                  17
                </div>
                <h4>
                  Hablará en parábolas
                </h4>
                <div className="prophecy-reference">
                  Salmo 78:2
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 13:34
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-17', 24, 0.6, (17 % 4) * 60)} ref={p.v.observar('profecia-17')}>
                <div className="prophecy-number">
                  18
                </div>
                <h4>
                  Sanará a los quebrantados
                </h4>
                <div className="prophecy-reference">
                  Isaías 61:1-2
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 4:18-19
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-18', 24, 0.6, (18 % 4) * 60)} ref={p.v.observar('profecia-18')}>
                <div className="prophecy-number">
                  19
                </div>
                <h4>
                  Será sacerdote
                </h4>
                <div className="prophecy-reference">
                  Salmo 110:4
                </div>
                <div className="prophecy-fulfillment">
                  Hebreos 3:1
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-19', 24, 0.6, (19 % 4) * 60)} ref={p.v.observar('profecia-19')}>
                <div className="prophecy-number">
                  20
                </div>
                <h4>
                  Será profeta
                </h4>
                <div className="prophecy-reference">
                  Deuteronomio 18:15
                </div>
                <div className="prophecy-fulfillment">
                  Juan 6:14
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-20', 24, 0.6, (20 % 4) * 60)} ref={p.v.observar('profecia-20')}>
                <div className="prophecy-number">
                  21
                </div>
                <h4>
                  Será rey
                </h4>
                <div className="prophecy-reference">
                  Salmo 2:6
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 27:37
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-21', 24, 0.6, (21 % 4) * 60)} ref={p.v.observar('profecia-21')}>
                <div className="prophecy-number">
                  22
                </div>
                <h4>
                  Tendrá celo por el templo
                </h4>
                <div className="prophecy-reference">
                  Salmo 69:9
                </div>
                <div className="prophecy-fulfillment">
                  Juan 2:15-17
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-22', 24, 0.6, (22 % 4) * 60)} ref={p.v.observar('profecia-22')}>
                <div className="prophecy-number">
                  23
                </div>
                <h4>
                  Entrada triunfal
                </h4>
                <div className="prophecy-reference">
                  Zacarías 9:9
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 21:4-5
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-23', 24, 0.6, (23 % 4) * 60)} ref={p.v.observar('profecia-23')}>
                <div className="prophecy-number">
                  24
                </div>
                <h4>
                  Piedra rechazada
                </h4>
                <div className="prophecy-reference">
                  Salmo 118:22
                </div>
                <div className="prophecy-fulfillment">
                  1 Pedro 2:7
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-24', 24, 0.6, (24 % 4) * 60)} ref={p.v.observar('profecia-24')}>
                <div className="prophecy-number">
                  25
                </div>
                <h4>
                  Luz para los gentiles
                </h4>
                <div className="prophecy-reference">
                  Isaías 60:3
                </div>
                <div className="prophecy-fulfillment">
                  Hechos 13:47-48
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-25', 24, 0.6, (25 % 4) * 60)} ref={p.v.observar('profecia-25')}>
                <div className="prophecy-number">
                  26
                </div>
                <h4>
                  Resucitará a los muertos
                </h4>
                <div className="prophecy-reference">
                  Isaías 26:19
                </div>
                <div className="prophecy-fulfillment">
                  Juan 11:43-44
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-26', 24, 0.6, (26 % 4) * 60)} ref={p.v.observar('profecia-26')}>
                <div className="prophecy-number">
                  27
                </div>
                <h4>
                  Sanará a los ciegos
                </h4>
                <div className="prophecy-reference">
                  Isaías 35:5
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 9:27-30
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-27', 24, 0.6, (27 % 4) * 60)} ref={p.v.observar('profecia-27')}>
                <div className="prophecy-number">
                  28
                </div>
                <h4>
                  Sanará a los sordos
                </h4>
                <div className="prophecy-reference">
                  Isaías 35:5
                </div>
                <div className="prophecy-fulfillment">
                  Marcos 7:32-35
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-28', 24, 0.6, (28 % 4) * 60)} ref={p.v.observar('profecia-28')}>
                <div className="prophecy-number">
                  29
                </div>
                <h4>
                  Sanará a los cojos
                </h4>
                <div className="prophecy-reference">
                  Isaías 35:6
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 11:5
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-29', 24, 0.6, (29 % 4) * 60)} ref={p.v.observar('profecia-29')}>
                <div className="prophecy-number">
                  30
                </div>
                <h4>
                  No quebrantará la caña
                </h4>
                <div className="prophecy-reference">
                  Isaías 42:3
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 12:15-21
                </div>
              </div>
            </div>
            <div className={`prophecy-grid${p.categoria === 'sufrimiento' ? ' active' : ''}`} data-category="sufrimiento">
              <div className="prophecy-card" style={p.v.aparecer('profecia-30', 24, 0.6, (30 % 4) * 60)} ref={p.v.observar('profecia-30')}>
                <div className="prophecy-number">
                  31
                </div>
                <h4>
                  Traicionado por un amigo
                </h4>
                <div className="prophecy-reference">
                  Salmo 41:9
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 22:47-48
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-31', 24, 0.6, (31 % 4) * 60)} ref={p.v.observar('profecia-31')}>
                <div className="prophecy-number">
                  32
                </div>
                <h4>
                  Vendido por 30 piezas de plata
                </h4>
                <div className="prophecy-reference">
                  Zacarías 11:12
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 26:15
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-32', 24, 0.6, (32 % 4) * 60)} ref={p.v.observar('profecia-32')}>
                <div className="prophecy-number">
                  33
                </div>
                <h4>
                  Dinero devuelto
                </h4>
                <div className="prophecy-reference">
                  Zacarías 11:13
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 27:5
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-33', 24, 0.6, (33 % 4) * 60)} ref={p.v.observar('profecia-33')}>
                <div className="prophecy-number">
                  34
                </div>
                <h4>
                  Compra del campo del alfarero
                </h4>
                <div className="prophecy-reference">
                  Zacarías 11:13
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 27:7
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-34', 24, 0.6, (34 % 4) * 60)} ref={p.v.observar('profecia-34')}>
                <div className="prophecy-number">
                  35
                </div>
                <h4>
                  Abandonado por los discípulos
                </h4>
                <div className="prophecy-reference">
                  Zacarías 13:7
                </div>
                <div className="prophecy-fulfillment">
                  Marcos 14:50
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-35', 24, 0.6, (35 % 4) * 60)} ref={p.v.observar('profecia-35')}>
                <div className="prophecy-number">
                  36
                </div>
                <h4>
                  Acusado por falsos testigos
                </h4>
                <div className="prophecy-reference">
                  Salmo 35:11
                </div>
                <div className="prophecy-fulfillment">
                  Marcos 14:57
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-36', 24, 0.6, (36 % 4) * 60)} ref={p.v.observar('profecia-36')}>
                <div className="prophecy-number">
                  37
                </div>
                <h4>
                  Permanecerá en silencio
                </h4>
                <div className="prophecy-reference">
                  Isaías 53:7
                </div>
                <div className="prophecy-fulfillment">
                  Marcos 15:4-5
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-37', 24, 0.6, (37 % 4) * 60)} ref={p.v.observar('profecia-37')}>
                <div className="prophecy-number">
                  38
                </div>
                <h4>
                  Herido y molido
                </h4>
                <div className="prophecy-reference">
                  Isaías 53:5
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 27:26
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-38', 24, 0.6, (38 % 4) * 60)} ref={p.v.observar('profecia-38')}>
                <div className="prophecy-number">
                  39
                </div>
                <h4>
                  Azotado y escupido
                </h4>
                <div className="prophecy-reference">
                  Isaías 50:6
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 26:67
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-39', 24, 0.6, (39 % 4) * 60)} ref={p.v.observar('profecia-39')}>
                <div className="prophecy-number">
                  40
                </div>
                <h4>
                  Objeto de burla
                </h4>
                <div className="prophecy-reference">
                  Salmo 22:7-8
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 23:35
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-40', 24, 0.6, (40 % 4) * 60)} ref={p.v.observar('profecia-40')}>
                <div className="prophecy-number">
                  41
                </div>
                <h4>
                  Caerá bajo la cruz
                </h4>
                <div className="prophecy-reference">
                  Salmo 109:24-25
                </div>
                <div className="prophecy-fulfillment">
                  Juan 19:17
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-41', 24, 0.6, (41 % 4) * 60)} ref={p.v.observar('profecia-41')}>
                <div className="prophecy-number">
                  42
                </div>
                <h4>
                  Manos y pies horadados
                </h4>
                <div className="prophecy-reference">
                  Salmo 22:16
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 23:33
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-42', 24, 0.6, (42 % 4) * 60)} ref={p.v.observar('profecia-42')}>
                <div className="prophecy-number">
                  43
                </div>
                <h4>
                  Crucificado con ladrones
                </h4>
                <div className="prophecy-reference">
                  Isaías 53:12
                </div>
                <div className="prophecy-fulfillment">
                  Marcos 15:27
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-43', 24, 0.6, (43 % 4) * 60)} ref={p.v.observar('profecia-43')}>
                <div className="prophecy-number">
                  44
                </div>
                <h4>
                  Intercederá por los agresores
                </h4>
                <div className="prophecy-reference">
                  Isaías 53:12
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 23:34
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-44', 24, 0.6, (44 % 4) * 60)} ref={p.v.observar('profecia-44')}>
                <div className="prophecy-number">
                  45
                </div>
                <h4>
                  Rechazado por su pueblo
                </h4>
                <div className="prophecy-reference">
                  Isaías 53:3
                </div>
                <div className="prophecy-fulfillment">
                  Juan 7:5,48
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-45', 24, 0.6, (45 % 4) * 60)} ref={p.v.observar('profecia-45')}>
                <div className="prophecy-number">
                  46
                </div>
                <h4>
                  Odiado sin causa
                </h4>
                <div className="prophecy-reference">
                  Salmo 69:4
                </div>
                <div className="prophecy-fulfillment">
                  Juan 15:25
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-46', 24, 0.6, (46 % 4) * 60)} ref={p.v.observar('profecia-46')}>
                <div className="prophecy-number">
                  47
                </div>
                <h4>
                  Sus amigos permanecen lejos
                </h4>
                <div className="prophecy-reference">
                  Salmo 38:11
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 23:49
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-47', 24, 0.6, (47 % 4) * 60)} ref={p.v.observar('profecia-47')}>
                <div className="prophecy-number">
                  48
                </div>
                <h4>
                  Se repartirán sus vestidos
                </h4>
                <div className="prophecy-reference">
                  Salmo 22:18
                </div>
                <div className="prophecy-fulfillment">
                  Juan 19:23-24
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-48', 24, 0.6, (48 % 4) * 60)} ref={p.v.observar('profecia-48')}>
                <div className="prophecy-number">
                  49
                </div>
                <h4>
                  Sed y vinagre
                </h4>
                <div className="prophecy-reference">
                  Salmo 69:21
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 27:34
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-49', 24, 0.6, (49 % 4) * 60)} ref={p.v.observar('profecia-49')}>
                <div className="prophecy-number">
                  50
                </div>
                <h4>
                  Sus palabras: "Dios mío"
                </h4>
                <div className="prophecy-reference">
                  Salmo 22:1
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 27:46
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-50', 24, 0.6, (50 % 4) * 60)} ref={p.v.observar('profecia-50')}>
                <div className="prophecy-number">
                  51
                </div>
                <h4>
                  Encomienda su espíritu
                </h4>
                <div className="prophecy-reference">
                  Salmo 31:5
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 23:46
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-51', 24, 0.6, (51 % 4) * 60)} ref={p.v.observar('profecia-51')}>
                <div className="prophecy-number">
                  52
                </div>
                <h4>
                  No se quebrarán sus huesos
                </h4>
                <div className="prophecy-reference">
                  Salmo 34:20
                </div>
                <div className="prophecy-fulfillment">
                  Juan 19:33
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-52', 24, 0.6, (52 % 4) * 60)} ref={p.v.observar('profecia-52')}>
                <div className="prophecy-number">
                  53
                </div>
                <h4>
                  Su costado traspasado
                </h4>
                <div className="prophecy-reference">
                  Zacarías 12:10
                </div>
                <div className="prophecy-fulfillment">
                  Juan 19:34
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-53', 24, 0.6, (53 % 4) * 60)} ref={p.v.observar('profecia-53')}>
                <div className="prophecy-number">
                  54
                </div>
                <h4>
                  Enterrado con los ricos
                </h4>
                <div className="prophecy-reference">
                  Isaías 53:9
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 27:57-60
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-54', 24, 0.6, (54 % 4) * 60)} ref={p.v.observar('profecia-54')}>
                <div className="prophecy-number">
                  55
                </div>
                <h4>
                  Tinieblas sobre la tierra
                </h4>
                <div className="prophecy-reference">
                  Amós 8:9
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 27:45
                </div>
              </div>
            </div>
            <div className={`prophecy-grid${p.categoria === 'resurreccion' ? ' active' : ''}`} data-category="resurreccion">
              <div className="prophecy-card" style={p.v.aparecer('profecia-55', 24, 0.6, (55 % 4) * 60)} ref={p.v.observar('profecia-55')}>
                <div className="prophecy-number">
                  56
                </div>
                <h4>
                  Su resurrección
                </h4>
                <div className="prophecy-reference">
                  Salmo 16:10
                </div>
                <div className="prophecy-fulfillment">
                  Marcos 16:6-7
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-56', 24, 0.6, (56 % 4) * 60)} ref={p.v.observar('profecia-56')}>
                <div className="prophecy-number">
                  57
                </div>
                <h4>
                  Su ascensión
                </h4>
                <div className="prophecy-reference">
                  Salmo 68:18
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 24:51
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-57', 24, 0.6, (57 % 4) * 60)} ref={p.v.observar('profecia-57')}>
                <div className="prophecy-number">
                  58
                </div>
                <h4>
                  Se sentará a la diestra
                </h4>
                <div className="prophecy-reference">
                  Salmo 110:1
                </div>
                <div className="prophecy-fulfillment">
                  Hebreos 1:3
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-58', 24, 0.6, (58 % 4) * 60)} ref={p.v.observar('profecia-58')}>
                <div className="prophecy-number">
                  59
                </div>
                <h4>
                  Será exaltado
                </h4>
                <div className="prophecy-reference">
                  Isaías 52:13
                </div>
                <div className="prophecy-fulfillment">
                  Filipenses 2:9-11
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-59', 24, 0.6, (59 % 4) * 60)} ref={p.v.observar('profecia-59')}>
                <div className="prophecy-number">
                  60
                </div>
                <h4>
                  Será llamado Señor
                </h4>
                <div className="prophecy-reference">
                  Salmo 110:1
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 2:11
                </div>
              </div>
            </div>
            <div className={`prophecy-grid${p.categoria === 'caracter' ? ' active' : ''}`} data-category="caracter">
              <div className="prophecy-card" style={p.v.aparecer('profecia-60', 24, 0.6, (60 % 4) * 60)} ref={p.v.observar('profecia-60')}>
                <div className="prophecy-number">
                  61
                </div>
                <h4>
                  Existencia eterna
                </h4>
                <div className="prophecy-reference">
                  Miqueas 5:2
                </div>
                <div className="prophecy-fulfillment">
                  Juan 8:58
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-61', 24, 0.6, (61 % 4) * 60)} ref={p.v.observar('profecia-61')}>
                <div className="prophecy-number">
                  62
                </div>
                <h4>
                  Será llamado Dios
                </h4>
                <div className="prophecy-reference">
                  Isaías 40:3
                </div>
                <div className="prophecy-fulfillment">
                  Juan 1:23
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-62', 24, 0.6, (62 % 4) * 60)} ref={p.v.observar('profecia-62')}>
                <div className="prophecy-number">
                  63
                </div>
                <h4>
                  Será Emanuel
                </h4>
                <div className="prophecy-reference">
                  Isaías 7:14
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 1:23
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-63', 24, 0.6, (63 % 4) * 60)} ref={p.v.observar('profecia-63')}>
                <div className="prophecy-number">
                  64
                </div>
                <h4>
                  Será el Hijo de Dios
                </h4>
                <div className="prophecy-reference">
                  Salmo 2:7
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 3:17
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-64', 24, 0.6, (64 % 4) * 60)} ref={p.v.observar('profecia-64')}>
                <div className="prophecy-number">
                  65
                </div>
                <h4>
                  Será el buen pastor
                </h4>
                <div className="prophecy-reference">
                  Ezequiel 34:23
                </div>
                <div className="prophecy-fulfillment">
                  Juan 10:11
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-65', 24, 0.6, (65 % 4) * 60)} ref={p.v.observar('profecia-65')}>
                <div className="prophecy-number">
                  66
                </div>
                <h4>
                  Será Dios fuerte
                </h4>
                <div className="prophecy-reference">
                  Isaías 9:6
                </div>
                <div className="prophecy-fulfillment">
                  Juan 1:1
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-66', 24, 0.6, (66 % 4) * 60)} ref={p.v.observar('profecia-66')}>
                <div className="prophecy-number">
                  67
                </div>
                <h4>
                  Padre eterno
                </h4>
                <div className="prophecy-reference">
                  Isaías 9:6
                </div>
                <div className="prophecy-fulfillment">
                  Juan 10:30
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-67', 24, 0.6, (67 % 4) * 60)} ref={p.v.observar('profecia-67')}>
                <div className="prophecy-number">
                  68
                </div>
                <h4>
                  Príncipe de paz
                </h4>
                <div className="prophecy-reference">
                  Isaías 9:6
                </div>
                <div className="prophecy-fulfillment">
                  Juan 16:33
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-68', 24, 0.6, (68 % 4) * 60)} ref={p.v.observar('profecia-68')}>
                <div className="prophecy-number">
                  69
                </div>
                <h4>
                  Será adorado
                </h4>
                <div className="prophecy-reference">
                  Salmo 45:11
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 2:2
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-69', 24, 0.6, (69 % 4) * 60)} ref={p.v.observar('profecia-69')}>
                <div className="prophecy-number">
                  70
                </div>
                <h4>
                  Será imparcial
                </h4>
                <div className="prophecy-reference">
                  Isaías 11:3
                </div>
                <div className="prophecy-fulfillment">
                  Juan 7:24
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-70', 24, 0.6, (70 % 4) * 60)} ref={p.v.observar('profecia-70')}>
                <div className="prophecy-number">
                  71
                </div>
                <h4>
                  Será justo
                </h4>
                <div className="prophecy-reference">
                  Jeremías 23:5
                </div>
                <div className="prophecy-fulfillment">
                  Juan 5:30
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-71', 24, 0.6, (71 % 4) * 60)} ref={p.v.observar('profecia-71')}>
                <div className="prophecy-number">
                  72
                </div>
                <h4>
                  Será misericordioso
                </h4>
                <div className="prophecy-reference">
                  Isaías 42:3
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 12:15
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-72', 24, 0.6, (72 % 4) * 60)} ref={p.v.observar('profecia-72')}>
                <div className="prophecy-number">
                  73
                </div>
                <h4>
                  Será verdadero
                </h4>
                <div className="prophecy-reference">
                  Isaías 25:1
                </div>
                <div className="prophecy-fulfillment">
                  Juan 14:6
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-73', 24, 0.6, (73 % 4) * 60)} ref={p.v.observar('profecia-73')}>
                <div className="prophecy-number">
                  74
                </div>
                <h4>
                  Sin pecado
                </h4>
                <div className="prophecy-reference">
                  Isaías 53:9
                </div>
                <div className="prophecy-fulfillment">
                  1 Pedro 2:22
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-74', 24, 0.6, (74 % 4) * 60)} ref={p.v.observar('profecia-74')}>
                <div className="prophecy-number">
                  75
                </div>
                <h4>
                  Su naturaleza espiritual
                </h4>
                <div className="prophecy-reference">
                  Malaquías 3:1
                </div>
                <div className="prophecy-fulfillment">
                  Juan 4:24
                </div>
              </div>
            </div>
            <div className={`prophecy-grid${p.categoria === 'reino' ? ' active' : ''}`} data-category="reino">
              <div className="prophecy-card" style={p.v.aparecer('profecia-75', 24, 0.6, (75 % 4) * 60)} ref={p.v.observar('profecia-75')}>
                <div className="prophecy-number">
                  76
                </div>
                <h4>
                  Reino eterno
                </h4>
                <div className="prophecy-reference">
                  Daniel 7:14
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 1:33
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-76', 24, 0.6, (76 % 4) * 60)} ref={p.v.observar('profecia-76')}>
                <div className="prophecy-number">
                  77
                </div>
                <h4>
                  Conquistará la muerte
                </h4>
                <div className="prophecy-reference">
                  Isaías 25:8
                </div>
                <div className="prophecy-fulfillment">
                  1 Corintios 15:54
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-77', 24, 0.6, (77 % 4) * 60)} ref={p.v.observar('profecia-77')}>
                <div className="prophecy-number">
                  78
                </div>
                <h4>
                  Reinará sobre las naciones
                </h4>
                <div className="prophecy-reference">
                  Salmo 72:11
                </div>
                <div className="prophecy-fulfillment">
                  Filipenses 2:10
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-78', 24, 0.6, (78 % 4) * 60)} ref={p.v.observar('profecia-78')}>
                <div className="prophecy-number">
                  79
                </div>
                <h4>
                  El gobierno estará sobre su hombro
                </h4>
                <div className="prophecy-reference">
                  Isaías 9:6
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 28:18
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-79', 24, 0.6, (79 % 4) * 60)} ref={p.v.observar('profecia-79')}>
                <div className="prophecy-number">
                  80
                </div>
                <h4>
                  Su reino no tendrá fin
                </h4>
                <div className="prophecy-reference">
                  Daniel 2:44
                </div>
                <div className="prophecy-fulfillment">
                  Lucas 1:33
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-80', 24, 0.6, (80 % 4) * 60)} ref={p.v.observar('profecia-80')}>
                <div className="prophecy-number">
                  81
                </div>
                <h4>
                  Juez de las naciones
                </h4>
                <div className="prophecy-reference">
                  Isaías 2:4
                </div>
                <div className="prophecy-fulfillment">
                  Juan 5:22
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-81', 24, 0.6, (81 % 4) * 60)} ref={p.v.observar('profecia-81')}>
                <div className="prophecy-number">
                  82
                </div>
                <h4>
                  Rey de reyes
                </h4>
                <div className="prophecy-reference">
                  Salmo 72:11
                </div>
                <div className="prophecy-fulfillment">
                  Apocalipsis 17:14
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-82', 24, 0.6, (82 % 4) * 60)} ref={p.v.observar('profecia-82')}>
                <div className="prophecy-number">
                  83
                </div>
                <h4>
                  Señor de señores
                </h4>
                <div className="prophecy-reference">
                  Deuteronomio 10:17
                </div>
                <div className="prophecy-fulfillment">
                  Apocalipsis 17:14
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-83', 24, 0.6, (83 % 4) * 60)} ref={p.v.observar('profecia-83')}>
                <div className="prophecy-number">
                  84
                </div>
                <h4>
                  Su venida en gloria
                </h4>
                <div className="prophecy-reference">
                  Isaías 40:5
                </div>
                <div className="prophecy-fulfillment">
                  Mateo 24:30
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-84', 24, 0.6, (84 % 4) * 60)} ref={p.v.observar('profecia-84')}>
                <div className="prophecy-number">
                  85
                </div>
                <h4>
                  Regeneración de Israel
                </h4>
                <div className="prophecy-reference">
                  Isaías 60:1-3
                </div>
                <div className="prophecy-fulfillment">
                  Romanos 11:26
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-85', 24, 0.6, (85 % 4) * 60)} ref={p.v.observar('profecia-85')}>
                <div className="prophecy-number">
                  86
                </div>
                <h4>
                  Piedra angular
                </h4>
                <div className="prophecy-reference">
                  Salmo 118:22
                </div>
                <div className="prophecy-fulfillment">
                  Efesios 2:20
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-86', 24, 0.6, (86 % 4) * 60)} ref={p.v.observar('profecia-86')}>
                <div className="prophecy-number">
                  87
                </div>
                <h4>
                  Nueva Jerusalén
                </h4>
                <div className="prophecy-reference">
                  Isaías 65:17
                </div>
                <div className="prophecy-fulfillment">
                  Apocalipsis 21:1
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-87', 24, 0.6, (87 % 4) * 60)} ref={p.v.observar('profecia-87')}>
                <div className="prophecy-number">
                  88
                </div>
                <h4>
                  Restauración universal
                </h4>
                <div className="prophecy-reference">
                  Isaías 11:6
                </div>
                <div className="prophecy-fulfillment">
                  Romanos 8:19-21
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-88', 24, 0.6, (88 % 4) * 60)} ref={p.v.observar('profecia-88')}>
                <div className="prophecy-number">
                  89
                </div>
                <h4>
                  Paz eterna
                </h4>
                <div className="prophecy-reference">
                  Isaías 2:4
                </div>
                <div className="prophecy-fulfillment">
                  Efesios 2:14
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-89', 24, 0.6, (89 % 4) * 60)} ref={p.v.observar('profecia-89')}>
                <div className="prophecy-number">
                  90
                </div>
                <h4>
                  Gloria de Dios revelada
                </h4>
                <div className="prophecy-reference">
                  Isaías 40:5
                </div>
                <div className="prophecy-fulfillment">
                  Juan 1:14
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-90', 24, 0.6, (90 % 4) * 60)} ref={p.v.observar('profecia-90')}>
                <div className="prophecy-number">
                  91
                </div>
                <h4>
                  Nombre sobre todo nombre
                </h4>
                <div className="prophecy-reference">
                  Isaías 45:23
                </div>
                <div className="prophecy-fulfillment">
                  Filipenses 2:9-11
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-91', 24, 0.6, (91 % 4) * 60)} ref={p.v.observar('profecia-91')}>
                <div className="prophecy-number">
                  92
                </div>
                <h4>
                  Emanuel: Dios con nosotros
                </h4>
                <div className="prophecy-reference">
                  Isaías 7:14
                </div>
                <div className="prophecy-fulfillment">
                  Apocalipsis 21:3
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-92', 24, 0.6, (92 % 4) * 60)} ref={p.v.observar('profecia-92')}>
                <div className="prophecy-number">
                  93
                </div>
                <h4>
                  Consumación del tiempo
                </h4>
                <div className="prophecy-reference">
                  Daniel 2:44
                </div>
                <div className="prophecy-fulfillment">
                  1 Corintios 15:24
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-93', 24, 0.6, (93 % 4) * 60)} ref={p.v.observar('profecia-93')}>
                <div className="prophecy-number">
                  94
                </div>
                <h4>
                  Todo ojo le verá
                </h4>
                <div className="prophecy-reference">
                  Zacarías 12:10
                </div>
                <div className="prophecy-fulfillment">
                  Apocalipsis 1:7
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-94', 24, 0.6, (94 % 4) * 60)} ref={p.v.observar('profecia-94')}>
                <div className="prophecy-number">
                  95
                </div>
                <h4>
                  Alfa y Omega
                </h4>
                <div className="prophecy-reference">
                  Isaías 44:6
                </div>
                <div className="prophecy-fulfillment">
                  Apocalipsis 1:8
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-95', 24, 0.6, (95 % 4) * 60)} ref={p.v.observar('profecia-95')}>
                <div className="prophecy-number">
                  96
                </div>
                <h4>
                  Cordero de Dios
                </h4>
                <div className="prophecy-reference">
                  Isaías 53:7
                </div>
                <div className="prophecy-fulfillment">
                  Juan 1:29
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-96', 24, 0.6, (96 % 4) * 60)} ref={p.v.observar('profecia-96')}>
                <div className="prophecy-number">
                  97
                </div>
                <h4>
                  León de Judá
                </h4>
                <div className="prophecy-reference">
                  Génesis 49:9
                </div>
                <div className="prophecy-fulfillment">
                  Apocalipsis 5:5
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-97', 24, 0.6, (97 % 4) * 60)} ref={p.v.observar('profecia-97')}>
                <div className="prophecy-number">
                  98
                </div>
                <h4>
                  Raíz de David
                </h4>
                <div className="prophecy-reference">
                  Isaías 11:1
                </div>
                <div className="prophecy-fulfillment">
                  Apocalipsis 22:16
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-98', 24, 0.6, (98 % 4) * 60)} ref={p.v.observar('profecia-98')}>
                <div className="prophecy-number">
                  99
                </div>
                <h4>
                  Estrella de Jacob
                </h4>
                <div className="prophecy-reference">
                  Números 24:17
                </div>
                <div className="prophecy-fulfillment">
                  Apocalipsis 22:16
                </div>
              </div>
              <div className="prophecy-card" style={p.v.aparecer('profecia-99', 24, 0.6, (99 % 4) * 60)} ref={p.v.observar('profecia-99')}>
                <div className="prophecy-number">
                  100
                </div>
                <h4>
                  Eternidad del Mesías
                </h4>
                <div className="prophecy-reference">
                  Salmo 102:25-27
                </div>
                <div className="prophecy-fulfillment">
                  Hebreos 1:10-12
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="conclusion-section">
        <div className="conclusion-content">
          <h2 className="conclusion-title">
            La maravilla del plan divino
          </h2>
          <p className="conclusion-text">
            A través de más de 4000 años de historia, Dios orquestó meticulosamente cada detalle para el cumplimiento de sus promesas mesiánicas. El linaje de Cristo no es solo una línea genealógica, sino la constelación que conecta toda la historia redentora, demostrando la fidelidad y soberanía absoluta de Dios.
          </p>
          <a href="https://www.scribd.com/doc/182129634/8740435-Profecias-Cumplidas-Por-Jesus" className="cta-button">
            Continuar estudiando
          </a>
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
                  <a href="/page/Época de Jesús/contexto-historico.html">
                    Contexto histórico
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
