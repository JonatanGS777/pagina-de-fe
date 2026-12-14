// Convertido de page/Figuras Bíblicas/figuras-cristo.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
import type { EstadoFigurasCristo } from './estado'

export function Contenido({ p }: { p: EstadoFigurasCristo }) {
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
      <section className="page-hero">
        <div className="hero-inner">
          <span className="hero-eyebrow">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
              <path d="M15 5.764v15" />
              <path d="M9 3.236v15" />
            </svg>
            {" "}Tipología del Antiguo Testamento
          </span>
          <h1 className="hero-title">
            Figuras de{" "}
            <em>
              Cristo
            </em>
            {" "}en el Antiguo Testamento
          </h1>
          <div className="hero-rule" />
          <p className="hero-subtitle">
            Personajes, animales, plantas y elementos de la creación que el Antiguo Testamento usa para anunciar al Mesías, miles de años antes de su venida.
          </p>
        </div>
      </section>
      <main className="page-main">
        <div className={`intro reveal${p.v.visto('r-0') ? ' visible' : ''}`} ref={p.v.observar('r-0')}>
          <span className="intro-label">
            Sombra de los bienes venideros
          </span>
          <h2 className="intro-title">
            Jesucristo prefigurado
          </h2>
          <div className="intro-rule" />
          <p>
            El Antiguo Testamento está lleno de símbolos, tipos y figuras que apuntan hacia Jesucristo. Esta tipología bíblica revela el plan divino en el que cada detalle de la creación y de la historia de Israel anunciaba al Mesías venidero.
          </p>
        </div>
        <div className={`folio-tabs reveal${p.v.visto('r-1') ? ' visible' : ''}`} ref={p.v.observar('r-1')}>
          <button className={`folio-tab${p.pestana === 'personajes' ? ' active' : ''}`} data-tab="personajes" onClick={() => p.elegir('personajes')} aria-pressed={p.pestana === 'personajes'}>
            Personajes bíblicos
          </button>
          <button className={`folio-tab${p.pestana === 'animales' ? ' active' : ''}`} data-tab="animales" onClick={() => p.elegir('animales')} aria-pressed={p.pestana === 'animales'}>
            Animales
          </button>
          <button className={`folio-tab${p.pestana === 'plantas' ? ' active' : ''}`} data-tab="plantas" onClick={() => p.elegir('plantas')} aria-pressed={p.pestana === 'plantas'}>
            Plantas y vegetación
          </button>
          <button className={`folio-tab${p.pestana === 'universo' ? ' active' : ''}`} data-tab="universo" onClick={() => p.elegir('universo')} aria-pressed={p.pestana === 'universo'}>
            Universo y tierra
          </button>
        </div>
        <div className={`folio-panel${p.pestana === 'personajes' ? ' active' : ''}`} id="personajes">
          <p className="panel-intro">
            "Y comenzando desde Moisés, y siguiendo por todos los profetas, les declaraba en todas las Escrituras lo que de él decían."{" "}
            <strong>
              Lucas 24:27
            </strong>
          </p>
          <div className="chronicle-list">
            <div className={`chronicle-item reveal${(p.v.visto('r-2') || p.abiertos.has('personajes')) ? ' visible' : ''}`} ref={p.v.observar('r-2')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
                  <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
                  <path d="M5 21h14" />
                </svg>
              </div>
              <div className="chronicle-body">
                <h3 className="chronicle-name">
                  Adán
                </h3>
                <p className="chronicle-role">
                  El primer hombre
                </p>
                <p className="chronicle-desc">
                  Como primer hombre y cabeza de la humanidad, Adán prefigura a Cristo, el "último Adán" y cabeza de la nueva creación.
                </p>
                <div className="chronicle-verse">
                  "Por tanto, así como el pecado entró en el mundo por un hombre, y por el pecado la muerte, así la muerte pasó a todos los hombres, por cuanto todos pecaron."
                  <span className="verse-ref">
                    Romanos 5:12
                  </span>
                </div>
              </div>
            </div>
            <div className={`chronicle-item reveal${(p.v.visto('r-3') || p.abiertos.has('personajes')) ? ' visible' : ''}`} ref={p.v.observar('r-3')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
                </svg>
              </div>
              <div className="chronicle-body">
                <h3 className="chronicle-name">
                  Abel
                </h3>
                <p className="chronicle-role">
                  El sacrificio aceptado
                </p>
                <p className="chronicle-desc">
                  Abel ofreció un sacrificio de sangre que Dios aceptó, prefigurando el sacrificio perfecto de Cristo.
                </p>
                <div className="chronicle-verse">
                  "Y Abel trajo también de los primogénitos de sus ovejas, de lo más gordo de ellas. Y miró Jehová con agrado a Abel y a su ofrenda."
                  <span className="verse-ref">
                    Génesis 4:4
                  </span>
                </div>
              </div>
            </div>
            <div className={`chronicle-item reveal${(p.v.visto('r-4') || p.abiertos.has('personajes')) ? ' visible' : ''}`} ref={p.v.observar('r-4')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
                  <path d="M5 21h14" />
                </svg>
              </div>
              <div className="chronicle-body">
                <h3 className="chronicle-name">
                  Melquisedec
                </h3>
                <p className="chronicle-role">
                  Rey y sacerdote
                </p>
                <p className="chronicle-desc">
                  El rey-sacerdote de Salem que bendijo a Abraham prefigura el doble oficio de Cristo como rey y sumo sacerdote eterno.
                </p>
                <div className="chronicle-verse">
                  "Tú eres sacerdote para siempre, según el orden de Melquisedec."
                  <span className="verse-ref">
                    Salmo 110:4
                  </span>
                </div>
              </div>
            </div>
            <div className={`chronicle-item reveal${(p.v.visto('r-5') || p.abiertos.has('personajes')) ? ' visible' : ''}`} ref={p.v.observar('r-5')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <div className="chronicle-body">
                <h3 className="chronicle-name">
                  José
                </h3>
                <p className="chronicle-role">
                  El amado y rechazado
                </p>
                <p className="chronicle-desc">
                  Amado por su padre, rechazado por sus hermanos y exaltado para ser salvador de su familia, José representa a Cristo en muchos aspectos.
                </p>
                <div className="chronicle-verse">
                  "Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien, para hacer lo que vemos hoy, para mantener en vida a mucho pueblo."
                  <span className="verse-ref">
                    Génesis 50:20
                  </span>
                </div>
              </div>
            </div>
            <div className={`chronicle-item reveal${(p.v.visto('r-6') || p.abiertos.has('personajes')) ? ' visible' : ''}`} ref={p.v.observar('r-6')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
                </svg>
              </div>
              <div className="chronicle-body">
                <h3 className="chronicle-name">
                  Moisés
                </h3>
                <p className="chronicle-role">
                  El libertador y mediador
                </p>
                <p className="chronicle-desc">
                  Moisés liberó a Israel de la esclavitud egipcia y medió entre Dios y el pueblo, como Cristo nos libera del pecado y es nuestro mediador.
                </p>
                <div className="chronicle-verse">
                  "Profeta de en medio de ti, de tus hermanos, como yo, te levantará Jehová tu Dios; a él oiréis."
                  <span className="verse-ref">
                    Deuteronomio 18:15
                  </span>
                </div>
              </div>
            </div>
            <div className={`chronicle-item reveal${(p.v.visto('r-7') || p.abiertos.has('personajes')) ? ' visible' : ''}`} ref={p.v.observar('r-7')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </div>
              <div className="chronicle-body">
                <h3 className="chronicle-name">
                  David
                </h3>
                <p className="chronicle-role">
                  El rey según el corazón de Dios
                </p>
                <p className="chronicle-desc">
                  El rey pastor que gobernó con justicia y venció a Goliat prefigura a Cristo, el buen pastor y descendiente davídico que reina eternamente.
                </p>
                <div className="chronicle-verse">
                  "Afirmó Jehová mi reino sobre Israel para siempre, por David mi siervo, a quien yo elegí."
                  <span className="verse-ref">
                    1 Reyes 8:16
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`folio-panel${p.pestana === 'animales' ? ' active' : ''}`} id="animales">
          <p className="panel-intro">
            "Al día siguiente vio Juan a Jesús que venía a él, y dijo: He aquí el Cordero de Dios, que quita el pecado del mundo."{" "}
            <strong>
              Juan 1:29
            </strong>
          </p>
          <div className="folio-grid">
            <div className={`folio-card folio-card--animales reveal${(p.v.visto('r-8') || p.abiertos.has('animales')) ? ' visible' : ''}`} ref={p.v.observar('r-8')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />
                </svg>
              </div>
              <h3 className="folio-name">
                El cordero
              </h3>
              <p className="folio-desc">
                El cordero era el animal de sacrificio por excelencia en el Antiguo Testamento, especialmente en la Pascua, prefigurando a Cristo como "el Cordero de Dios que quita el pecado del mundo".
              </p>
              <div className="folio-verse">
                "Será sin defecto, macho de un año; lo tomaréis de las ovejas o de las cabras."
                <span className="verse-ref">
                  Éxodo 12:5
                </span>
              </div>
            </div>
            <div className={`folio-card folio-card--animales reveal${(p.v.visto('r-9') || p.abiertos.has('animales')) ? ' visible' : ''}`} ref={p.v.observar('r-9')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
                  <path d="M5 21h14" />
                </svg>
              </div>
              <h3 className="folio-name">
                El león
              </h3>
              <p className="folio-desc">
                Símbolo de poder y majestad real, el león prefigura a Cristo como "el León de la tribu de Judá" que reina victorioso sobre sus enemigos.
              </p>
              <div className="folio-verse">
                "Cachorro de león, Judá; de la presa subiste, hijo mío. Se encorvó, se echó como león, así como león viejo: ¿quién lo despertará?"
                <span className="verse-ref">
                  Génesis 49:9
                </span>
              </div>
            </div>
            <div className={`folio-card folio-card--animales reveal${(p.v.visto('r-10') || p.abiertos.has('animales')) ? ' visible' : ''}`} ref={p.v.observar('r-10')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 7-7 7 7" />
                  <path d="M12 19V5" />
                </svg>
              </div>
              <h3 className="folio-name">
                La serpiente de bronce
              </h3>
              <p className="folio-desc">
                La serpiente levantada por Moisés en el desierto para salvar al pueblo prefigura a Cristo levantado en la cruz para nuestra salvación.
              </p>
              <div className="folio-verse">
                "Y como Moisés levantó la serpiente en el desierto, así es necesario que el Hijo del Hombre sea levantado, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna."
                <span className="verse-ref">
                  Juan 3:14–15
                </span>
              </div>
            </div>
            <div className={`folio-card folio-card--animales reveal${(p.v.visto('r-11') || p.abiertos.has('animales')) ? ' visible' : ''}`} ref={p.v.observar('r-11')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 className="folio-name">
                El macho cabrío
              </h3>
              <p className="folio-desc">
                En el Día de la Expiación, el macho cabrío cargaba simbólicamente con los pecados del pueblo, como Cristo cargó con nuestros pecados.
              </p>
              <div className="folio-verse">
                "Y pondrá Aarón sus dos manos sobre la cabeza del macho cabrío vivo, y confesará sobre él todas las iniquidades de los hijos de Israel."
                <span className="verse-ref">
                  Levítico 16:21
                </span>
              </div>
            </div>
            <div className={`folio-card folio-card--animales reveal${(p.v.visto('r-12') || p.abiertos.has('animales')) ? ' visible' : ''}`} ref={p.v.observar('r-12')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14.086 18.412A2 2 0 0112.67 19H5v-7.672a2 2 0 01.586-1.414L11.75 3.75a6 6 0 118.49 8.49z" />
                  <path d="M16 8 2 22" />
                  <path d="M17.488 15H9" />
                </svg>
              </div>
              <h3 className="folio-name">
                La paloma
              </h3>
              <p className="folio-desc">
                Símbolo de pureza y paz, la paloma representa al Espíritu Santo que descendió sobre Jesús y que continúa obrando a través de él.
              </p>
              <div className="folio-verse">
                "Y descendió el Espíritu Santo sobre él en forma corporal, como paloma, y vino una voz del cielo que decía: Tú eres mi Hijo amado; en ti tengo complacencia."
                <span className="verse-ref">
                  Lucas 3:22
                </span>
              </div>
            </div>
            <div className={`folio-card folio-card--animales reveal${(p.v.visto('r-13') || p.abiertos.has('animales')) ? ' visible' : ''}`} ref={p.v.observar('r-13')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
                </svg>
              </div>
              <h3 className="folio-name">
                El buey
              </h3>
              <p className="folio-desc">
                Animal de sacrificio y de servicio, representa a Cristo como siervo sufriente que se ofreció a sí mismo por nosotros.
              </p>
              <div className="folio-verse">
                "Porque ni aun el Hijo del Hombre vino para ser servido, sino para servir, y para dar su vida en rescate por muchos."
                <span className="verse-ref">
                  Marcos 10:45
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className={`folio-panel${p.pestana === 'plantas' ? ' active' : ''}`} id="plantas">
          <p className="panel-intro">
            "Yo soy la vid verdadera, y mi Padre es el labrador. Todo pámpano que en mí no lleva fruto, lo quitará; y todo aquel que lleva fruto, lo limpiará, para que lleve más fruto."{" "}
            <strong>
              Juan 15:1–2
            </strong>
          </p>
          <div className="folio-grid">
            <div className={`folio-card folio-card--plantas reveal${(p.v.visto('r-14') || p.abiertos.has('plantas')) ? ' visible' : ''}`} ref={p.v.observar('r-14')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
              </div>
              <h3 className="folio-name">
                La vid
              </h3>
              <p className="folio-desc">
                Israel era comparado con una vid, pero Cristo se proclamó a sí mismo como "la vid verdadera" que da vida y sustento a sus ramas.
              </p>
              <div className="folio-verse">
                "Yo soy la vid, vosotros los pámpanos; el que permanece en mí, y yo en él, éste lleva mucho fruto; porque separados de mí nada podéis hacer."
                <span className="verse-ref">
                  Juan 15:5
                </span>
              </div>
            </div>
            <div className={`folio-card folio-card--plantas reveal${(p.v.visto('r-15') || p.abiertos.has('plantas')) ? ' visible' : ''}`} ref={p.v.observar('r-15')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8" />
                </svg>
              </div>
              <h3 className="folio-name">
                El árbol de la vida
              </h3>
              <p className="folio-desc">
                Presente en el Edén y en la nueva Jerusalén, el árbol de la vida representa a Cristo, fuente de vida eterna para todos los que creen en él.
              </p>
              <div className="folio-verse">
                "En medio de la calle de la ciudad, y a uno y otro lado del río, estaba el árbol de la vida, que produce doce frutos, dando cada mes su fruto; y las hojas del árbol eran para la sanidad de las naciones."
                <span className="verse-ref">
                  Apocalipsis 22:2
                </span>
              </div>
            </div>
            <div className={`folio-card folio-card--plantas reveal${(p.v.visto('r-16') || p.abiertos.has('plantas')) ? ' visible' : ''}`} ref={p.v.observar('r-16')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
                  <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
                  <path d="M5 21h14" />
                </svg>
              </div>
              <h3 className="folio-name">
                El grano de trigo
              </h3>
              <p className="folio-desc">
                El grano que muere para producir fruto representa a Jesús, quien murió para dar vida abundante a muchos.
              </p>
              <div className="folio-verse">
                "De cierto, de cierto os digo, que si el grano de trigo no cae en la tierra y muere, queda solo; pero si muere, lleva mucho fruto."
                <span className="verse-ref">
                  Juan 12:24
                </span>
              </div>
            </div>
            <div className={`folio-card folio-card--plantas reveal${(p.v.visto('r-17') || p.abiertos.has('plantas')) ? ' visible' : ''}`} ref={p.v.observar('r-17')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <h3 className="folio-name">
                La rosa de Sarón
              </h3>
              <p className="folio-desc">
                Esta flor mencionada en Cantares simboliza la belleza y fragancia de Cristo, que florece incluso en lugares áridos.
              </p>
              <div className="folio-verse">
                "Yo soy la rosa de Sarón, y el lirio de los valles."
                <span className="verse-ref">
                  Cantares 2:1
                </span>
              </div>
            </div>
            <div className={`folio-card folio-card--plantas reveal${(p.v.visto('r-18') || p.abiertos.has('plantas')) ? ' visible' : ''}`} ref={p.v.observar('r-18')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 className="folio-name">
                El lirio de los valles
              </h3>
              <p className="folio-desc">
                Símbolo de pureza y humildad, representa a Cristo que creció en humildad y sin pretensiones mundanas.
              </p>
              <div className="folio-verse">
                "Como el lirio entre los espinos, así es mi amiga entre las doncellas."
                <span className="verse-ref">
                  Cantares 2:2
                </span>
              </div>
            </div>
            <div className={`folio-card folio-card--plantas reveal${(p.v.visto('r-19') || p.abiertos.has('plantas')) ? ' visible' : ''}`} ref={p.v.observar('r-19')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
                  <path d="M5 21h14" />
                </svg>
              </div>
              <h3 className="folio-name">
                La raíz de Isaí
              </h3>
              <p className="folio-desc">
                Profetizado por Isaías, Cristo es el renuevo que brotaría de la familia de Isaí, padre de David, incluso cuando parecía que esta línea real había sido cortada.
              </p>
              <div className="folio-verse">
                "Saldrá una vara del tronco de Isaí, y un vástago retoñará de sus raíces."
                <span className="verse-ref">
                  Isaías 11:1
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className={`folio-panel${p.pestana === 'universo' ? ' active' : ''}`} id="universo">
          <p className="panel-intro">
            "Yo soy el alfa y la omega, principio y fin, dice el Señor, el que es y que era y que ha de venir, el Todopoderoso."{" "}
            <strong>
              Apocalipsis 1:8
            </strong>
          </p>
          <div className="universo-grid">
            <div className={`universo-cell reveal${(p.v.visto('r-20') || p.abiertos.has('universo')) ? ' visible' : ''}`} ref={p.v.observar('r-20')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                </svg>
              </div>
              <h3 className="universo-name">
                El sol
              </h3>
              <p className="universo-desc">
                Como el sol ilumina y da vida al mundo, Cristo es "el Sol de justicia" que trae luz, verdad y vida al universo espiritual.
              </p>
              <span className="universo-ref">
                Malaquías 4:2
              </span>
            </div>
            <div className={`universo-cell reveal${(p.v.visto('r-21') || p.abiertos.has('universo')) ? ' visible' : ''}`} ref={p.v.observar('r-21')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <h3 className="universo-name">
                La estrella de Jacob
              </h3>
              <p className="universo-desc">
                Profetizada por Balaam, esta estrella representa al Mesías que guiaría a su pueblo, como la estrella que guió a los magos a Belén.
              </p>
              <span className="universo-ref">
                Números 24:17
              </span>
            </div>
            <div className={`universo-cell reveal${(p.v.visto('r-22') || p.abiertos.has('universo')) ? ' visible' : ''}`} ref={p.v.observar('r-22')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 9h4" />
                  <path d="M12 7v5" />
                  <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
                  <path d="m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9" />
                  <path d="M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14" />
                </svg>
              </div>
              <h3 className="universo-name">
                La roca
              </h3>
              <p className="universo-desc">
                La roca que dio agua a Israel en el desierto prefigura a Cristo, fuente de agua viva y fundamento inquebrantable de nuestra fe.
              </p>
              <span className="universo-ref">
                1 Corintios 10:4
              </span>
            </div>
            <div className={`universo-cell reveal${(p.v.visto('r-23') || p.abiertos.has('universo')) ? ' visible' : ''}`} ref={p.v.observar('r-23')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                  <path d="M8 16H3v5" />
                </svg>
              </div>
              <h3 className="universo-name">
                El agua viva
              </h3>
              <p className="universo-desc">
                El agua que brotó de la roca y el agua de la purificación simbolizan a Cristo como fuente de vida espiritual y limpieza del pecado.
              </p>
              <span className="universo-ref">
                Juan 4:14
              </span>
            </div>
            <div className={`universo-cell reveal${(p.v.visto('r-24') || p.abiertos.has('universo')) ? ' visible' : ''}`} ref={p.v.observar('r-24')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
                </svg>
              </div>
              <h3 className="universo-name">
                El fuego
              </h3>
              <p className="universo-desc">
                El fuego de la zarza ardiente y la columna de fuego representan la presencia divina de Cristo que guía, purifica y no consume a su pueblo.
              </p>
              <span className="universo-ref">
                Éxodo 3:2; 13:21
              </span>
            </div>
            <div className={`universo-cell reveal${(p.v.visto('r-25') || p.abiertos.has('universo')) ? ' visible' : ''}`} ref={p.v.observar('r-25')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
                </svg>
              </div>
              <h3 className="universo-name">
                La nube
              </h3>
              <p className="universo-desc">
                La nube de la presencia divina que guió a Israel simboliza a Cristo como presencia divina entre su pueblo y guía en nuestro peregrinar.
              </p>
              <span className="universo-ref">
                Éxodo 13:21
              </span>
            </div>
            <div className={`universo-cell reveal${(p.v.visto('r-26') || p.abiertos.has('universo')) ? ' visible' : ''}`} ref={p.v.observar('r-26')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
                </svg>
              </div>
              <h3 className="universo-name">
                El maná
              </h3>
              <p className="universo-desc">
                El pan del cielo que alimentó a Israel en el desierto prefigura a Cristo como "el pan de vida" que satisface nuestra hambre espiritual.
              </p>
              <span className="universo-ref">
                Juan 6:35
              </span>
            </div>
            <div className={`universo-cell reveal${(p.v.visto('r-27') || p.abiertos.has('universo')) ? ' visible' : ''}`} ref={p.v.observar('r-27')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
              <h3 className="universo-name">
                La puerta
              </h3>
              <p className="universo-desc">
                Como la puerta del tabernáculo era el único acceso a la presencia de Dios, Cristo es "la puerta" por la cual tenemos acceso al Padre.
              </p>
              <span className="universo-ref">
                Juan 10:9
              </span>
            </div>
            <div className={`universo-cell reveal${(p.v.visto('r-28') || p.abiertos.has('universo')) ? ' visible' : ''}`} ref={p.v.observar('r-28')}>
              <div className="cap-box">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" />
                  <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" />
                  <path d="M16 17h4" />
                  <path d="M4 13h4" />
                </svg>
              </div>
              <h3 className="universo-name">
                El camino
              </h3>
              <p className="universo-desc">
                El camino por el desierto y el camino al lugar santísimo simbolizan a Cristo como "el camino" único hacia la presencia de Dios.
              </p>
              <span className="universo-ref">
                Juan 14:6
              </span>
            </div>
          </div>
        </div>
        <div className={`closing-verse reveal${p.v.visto('r-29') ? ' visible' : ''}`} ref={p.v.observar('r-29')}>
          <span className="closing-label">
            La clave de lectura
          </span>
          <p className="closing-text">
            "Escudriñad las Escrituras, porque a vosotros os parece que en ellas tenéis la vida eterna; y ellas son las que dan testimonio de mí."
          </p>
          <p className="closing-ref">
            Juan 5:39
          </p>
        </div>
      </main>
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
