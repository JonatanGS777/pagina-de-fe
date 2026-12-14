// Convertido de page/Época de Jesús/apologia-cristiana.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
import type { EstadoApologia } from './estado'

export function Contenido({ p }: { p: EstadoApologia }) {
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
              Apología cristiana
            </span>
          </nav>
        </div>
      </div>
      <section className="hero">
        <div className="container hero-content">
          <svg className="agora-svg" viewBox="0 0 400 180" aria-hidden="true">
            <path d="M40,60 L200,15 L360,60 Z" fill="#ede8dc" stroke="#1c3944" strokeWidth="1.5" />
            <rect x="35" y="60" width="330" height="10" fill="#ede8dc" stroke="#1c3944" strokeWidth="1" />
            <g stroke="#ede8dc" strokeWidth="10" opacity="0.9">
              <line x1="55" y1="72" x2="55" y2="150" />
              <line x1="95" y1="72" x2="95" y2="150" />
              <line x1="135" y1="72" x2="135" y2="150" />
              <line x1="175" y1="72" x2="175" y2="150" />
              <line x1="225" y1="72" x2="225" y2="150" />
              <line x1="265" y1="72" x2="265" y2="150" />
              <line x1="305" y1="72" x2="305" y2="150" />
              <line x1="345" y1="72" x2="345" y2="150" />
            </g>
            <rect x="35" y="150" width="330" height="10" fill="#ede8dc" stroke="#1c3944" strokeWidth="1" />
            <circle cx="200" cy="105" r="16" fill="none" stroke="#b3924a" strokeWidth="1.5" opacity="0.8" />
            <path d="M193,110 q7,-10 14,0" stroke="#b3924a" strokeWidth="1.5" fill="none" opacity="0.8" />
          </svg>
          {" "}
          <span className="hero-tag">
            Hechos 17:22
          </span>
          <h1 className="hero-title">
            Apología cristiana: el ágora
          </h1>
          <p className="hero-subtitle">
            Defendiendo la fe cristiana con fundamentos bíblicos, históricos y filosóficos, equipándote con respuestas a las preguntas más desafiantes
          </p>
          <a href="#preguntas" className="hero-cta">
            Explorar respuestas
          </a>
        </div>
      </section>
      <main className="main-content">
        <div className="container">
          <div className="info-blocks">
            <div className="info-block fade-in-up" style={p.v.aparecer('bloque-0', 20, 0.6, 0)} ref={p.v.observar('bloque-0')}>
              <div className="info-block-accent" />
              <div className="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                </svg>
              </div>
              <h3 className="info-block-title">
                ¿Qué es la apología?
              </h3>
              <p className="info-block-text">
                La apología cristiana es la defensa racional y fundamentada de la fe. El término deriva del griego{" "}
                <em>
                  apología
                </em>
                {" "}(ἀπολογία), que significa «dar una defensa». Se enfoca en responder preguntas, objeciones y críticas con argumentos lógicos y evidencias.
              </p>
            </div>
            <div className="info-block fade-in-up" style={p.v.aparecer('bloque-1', 20, 0.6, 0)} ref={p.v.observar('bloque-1')}>
              <div className="info-block-accent" />
              <div className="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
              </div>
              <h3 className="info-block-title">
                Base bíblica
              </h3>
              <p className="info-block-text">
                La apología tiene su fundamento en la Escritura. 1 Pedro 3:15 nos exhorta: "Santificad a Dios el Señor en vuestros corazones, y estad siempre preparados para presentar defensa con mansedumbre y reverencia ante todo el que os demande razón de la esperanza que hay en vosotros."
              </p>
            </div>
            <div className="info-block fade-in-up" style={p.v.aparecer('bloque-2', 20, 0.6, 0)} ref={p.v.observar('bloque-2')}>
              <div className="info-block-accent" />
              <div className="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" />
                </svg>
              </div>
              <h3 className="info-block-title">
                Propósito
              </h3>
              <p className="info-block-text">
                La apología cristiana busca demostrar la racionalidad de la fe, eliminar obstáculos intelectuales para los que buscan a Dios, fortalecer la fe de los creyentes y presentar una defensa coherente de la cosmovisión cristiana en la plaza pública de ideas.
              </p>
            </div>
          </div>
          <div className="section-title">
            <h2>
              Preguntas fundamentales
            </h2>
            <p>
              Respuestas bíblicas y razonadas a las interrogantes más desafiantes para la fe cristiana
            </p>
          </div>
          <div className="question-container" id="preguntas">
            <div className={`question-card fade-in-up${p.abierta === 0 ? ' active' : ''}`} style={p.v.aparecer('pregunta-0', 20, 0.6, 0)} ref={p.v.observar('pregunta-0')}>
              <div className="question-header" onClick={() => p.alternar(0)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar(0))} aria-expanded={p.abierta === 0}>
                <span className="question-num">
                  01
                </span>
                <h3 className="question-title">
                  ¿Cómo puede existir un Dios bueno cuando hay tanto sufrimiento en el mundo?
                </h3>
                <div className="question-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="q-chev">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <div className="question-body" style={{ maxHeight: p.alto(0) }}>
                <div className="question-body-inner" ref={p.refInterior(0)}>
                  <p>
                    El problema del sufrimiento es quizás uno de los desafíos más profundos para la fe cristiana. C. S. Lewis, en su obra{" "}
                    <em>
                      El problema del dolor
                    </em>
                    , aborda esta cuestión reconociendo que «el dolor sería un problema insoluble si el cristianismo no fuera verdadero». La respuesta cristiana se desarrolla en varios niveles:
                  </p>
                  <p>
                    <strong>
                      1. El libre albedrío humano:
                    </strong>
                    {" "}Dios creó a los seres humanos con libertad genuina para elegir el bien o el mal. Gran parte del sufrimiento en el mundo proviene de las decisiones equivocadas de las personas. Sin libertad, no existiría el amor auténtico, pero la libertad implica la posibilidad del mal.
                  </p>
                  <p>
                    <strong>
                      2. El mundo caído:
                    </strong>
                    {" "}La teología cristiana enseña que vivimos en un mundo que ha caído de su estado original perfecto. La naturaleza misma está "sujeta a vanidad", como explica Pablo en Romanos 8.
                  </p>
                  <div className="scripture">
                    "Porque sabemos que toda la creación gime a una, y a una está con dolores de parto hasta ahora."{" "}
                    <span className="scripture-ref">
                      Romanos 8:22
                    </span>
                  </div>
                  <p>
                    <strong>
                      3. El propósito redentor del sufrimiento:
                    </strong>
                    {" "}El cristianismo no niega el sufrimiento, sino que afirma que Dios puede usarlo con propósitos redentores, desarrollando el carácter y la fe.
                  </p>
                  <p>
                    <strong>
                      4. La solidaridad divina en el sufrimiento:
                    </strong>
                    {" "}En Cristo, Dios mismo entró en nuestro sufrimiento. Jesús experimentó el rechazo, la traición, la tortura y la muerte. Dios no es indiferente a nuestro dolor; lo ha experimentado.
                  </p>
                  <p>
                    <strong>
                      5. La promesa de redención final:
                    </strong>
                    {" "}El cristianismo promete que el sufrimiento no tendrá la última palabra. Habrá una renovación cósmica donde "enjugará Dios toda lágrima de los ojos" (Apocalipsis 21:4).
                  </p>
                </div>
              </div>
            </div>
            <div className={`question-card fade-in-up${p.abierta === 1 ? ' active' : ''}`} style={p.v.aparecer('pregunta-1', 20, 0.6, 0)} ref={p.v.observar('pregunta-1')}>
              <div className="question-header" onClick={() => p.alternar(1)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar(1))} aria-expanded={p.abierta === 1}>
                <span className="question-num">
                  02
                </span>
                <h3 className="question-title">
                  ¿Es razonable creer en los milagros en una era científica?
                </h3>
                <div className="question-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="q-chev">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <div className="question-body" style={{ maxHeight: p.alto(1) }}>
                <div className="question-body-inner" ref={p.refInterior(1)}>
                  <p>
                    La tensión entre ciencia y milagros es más aparente que real. La ciencia estudia cómo funciona normalmente el mundo natural mediante procesos regulares y repetibles. Los milagros, por definición, son eventos extraordinarios que trascienden estas regularidades debido a la intervención divina.
                  </p>
                  <p>
                    <strong>
                      1. Los milagros no contradicen la ciencia:
                    </strong>
                    {" "}Un milagro no es una violación de las leyes naturales, sino la intervención de un agente con poder superior. C. S. Lewis lo ilustra así: si pongo un billete de $100 en una caja cerrada y luego la abro para encontrar dos billetes de $100, no se han violado las leyes de la aritmética; más bien, alguien ha intervenido.
                  </p>
                  <p>
                    <strong>
                      2. El prejuicio anti-sobrenatural:
                    </strong>
                    {" "}La negación a priori de los milagros a menudo se basa en un prejuicio filosófico (naturalismo) más que en evidencia científica. Si Dios existe, los milagros son posibles.
                  </p>
                  <div className="scripture">
                    "Entonces, ¿por qué os parece a vosotros cosa increíble que Dios resucite a los muertos?"{" "}
                    <span className="scripture-ref">
                      Hechos 26:8
                    </span>
                  </div>
                  <p>
                    <strong>
                      3. Evidencia histórica:
                    </strong>
                    {" "}La evidencia histórica para ciertos milagros, particularmente la resurrección de Jesús, es sorprendentemente fuerte cuando se evalúa según los criterios históricos estándar. El cambio radical en los discípulos, que pasaron de estar escondidos por miedo a proclamar audazmente el evangelio, sugiere que experimentaron algo extraordinario.
                  </p>
                  <p>
                    <strong>
                      4. Testimonios contemporáneos:
                    </strong>
                    {" "}Existen numerosos testimonios de eventos milagrosos en la actualidad, muchos con evidencia médica o testimonial significativa, que sugieren que la era de los milagros no ha terminado.
                  </p>
                  <p>
                    <strong>
                      5. La compatibilidad con la cosmovisión cristiana:
                    </strong>
                    {" "}Los milagros son consistentes con la visión cristiana de un Dios personal que creó el universo y sigue interactuando con él. No son anomalías inexplicables, sino señales del Reino de Dios irrumpiendo en el mundo presente.
                  </p>
                </div>
              </div>
            </div>
            <div className={`question-card fade-in-up${p.abierta === 2 ? ' active' : ''}`} style={p.v.aparecer('pregunta-2', 20, 0.6, 0)} ref={p.v.observar('pregunta-2')}>
              <div className="question-header" onClick={() => p.alternar(2)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar(2))} aria-expanded={p.abierta === 2}>
                <span className="question-num">
                  03
                </span>
                <h3 className="question-title">
                  ¿Cómo sabemos que la Biblia es confiable y no simplemente un libro humano?
                </h3>
                <div className="question-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="q-chev">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <div className="question-body" style={{ maxHeight: p.alto(2) }}>
                <div className="question-body-inner" ref={p.refInterior(2)}>
                  <p>
                    La confiabilidad de la Biblia se puede evaluar desde múltiples perspectivas:
                  </p>
                  <p>
                    <strong>
                      1. Evidencia manuscrita:
                    </strong>
                    {" "}El Nuevo Testamento cuenta con más de 5800 manuscritos griegos, algunos de los cuales datan del siglo II. Esta abundancia de manuscritos permite a los eruditos reconstruir el texto original con extraordinaria precisión. Ningún otro documento de la Antigüedad se acerca a este nivel de atestación manuscrita.
                  </p>
                  <p>
                    <strong>
                      2. Confirmación arqueológica:
                    </strong>
                    {" "}Las excavaciones arqueológicas han confirmado repetidamente la precisión histórica y geográfica de los relatos bíblicos. Lugares, personas y eventos mencionados en la Biblia continúan siendo verificados por hallazgos arqueológicos.
                  </p>
                  <p>
                    <strong>
                      3. Coherencia interna:
                    </strong>
                    {" "}A pesar de haber sido escrita por aproximadamente 40 autores diferentes durante un período de 1500 años, la Biblia mantiene una asombrosa coherencia temática y teológica.
                  </p>
                  <div className="scripture">
                    "Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia."{" "}
                    <span className="scripture-ref">
                      2 Timoteo 3:16
                    </span>
                  </div>
                  <p>
                    <strong>
                      4. Cumplimiento profético:
                    </strong>
                    {" "}Numerosas profecías bíblicas se han cumplido con precisión, entre ellas, predicciones detalladas sobre la venida del Mesías escritas siglos antes del nacimiento de Jesús.
                  </p>
                  <p>
                    <strong>
                      5. Impacto transformador:
                    </strong>
                    {" "}A lo largo de los siglos, las enseñanzas bíblicas han demostrado un poder transformador en individuos y sociedades, sugiriendo que es más que simples palabras humanas.
                  </p>
                  <p>
                    <strong>
                      6. Testimonio del Espíritu Santo:
                    </strong>
                    {" "}Para los creyentes, el testimonio interno del Espíritu Santo confirma la autoridad divina de las Escrituras, permitiéndoles reconocer la voz de Dios en sus páginas.
                  </p>
                  <p>
                    Como señala Josh McDowell en{" "}
                    <em>
                      Evidencia que exige un veredicto
                    </em>
                    , la Biblia ha soportado siglos de escrutinio crítico y continúa resistiendo los intentos de desacreditarla, lo que sugiere que su origen trasciende lo meramente humano.
                  </p>
                </div>
              </div>
            </div>
            <div className={`question-card fade-in-up${p.abierta === 3 ? ' active' : ''}`} style={p.v.aparecer('pregunta-3', 20, 0.6, 0)} ref={p.v.observar('pregunta-3')}>
              <div className="question-header" onClick={() => p.alternar(3)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar(3))} aria-expanded={p.abierta === 3}>
                <span className="question-num">
                  04
                </span>
                <h3 className="question-title">
                  ¿Jesús realmente existió o es un personaje mítico?
                </h3>
                <div className="question-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="q-chev">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <div className="question-body" style={{ maxHeight: p.alto(3) }}>
                <div className="question-body-inner" ref={p.refInterior(3)}>
                  <p>
                    La existencia histórica de Jesús es aceptada por prácticamente todos los historiadores serios, independientemente de su afiliación religiosa. La evidencia incluye:
                  </p>
                  <p>
                    <strong>
                      1. Fuentes romanas:
                    </strong>
                    {" "}Historiadores romanos como Tácito (
                    <em>
                      Anales
                    </em>
                    , 15.44) y Suetonio (
                    <em>
                      Vida de Claudio
                    </em>
                    , 25.4) mencionan a Jesús y a los primeros cristianos. Tácito, quien escribió alrededor del 116 d. C., se refiere a «Christus», ejecutado por Poncio Pilato durante el reinado de Tiberio.
                  </p>
                  <p>
                    <strong>
                      2. Fuentes judías:
                    </strong>
                    {" "}El historiador judío Flavio Josefo menciona a Jesús dos veces en sus{" "}
                    <em>
                      Antigüedades judías
                    </em>
                    {" "}(18.3.3 y 20.9.1), escritas alrededor del 93–94 d. C. La referencia en 20.9.1 a «Santiago, hermano de Jesús llamado Cristo» es ampliamente reconocida como auténtica incluso por eruditos escépticos.
                  </p>
                  <p>
                    <strong>
                      3. Fuentes sirias:
                    </strong>
                    {" "}Mara bar Serapión, un estoico sirio, escribió una carta a su hijo (alrededor del 73 d. C.) en la que menciona al «sabio rey de los judíos» que fue ejecutado.
                  </p>
                  <p>
                    <strong>
                      4. Las epístolas de Pablo:
                    </strong>
                    {" "}Escritas entre los años 48 y 64 d. C., apenas entre 15 y 30 años después de la crucifixión, son ampliamente reconocidas como auténticas incluso por eruditos críticos.
                  </p>
                  <div className="scripture">
                    "Porque primeramente os he enseñado lo que asimismo recibí: Que Cristo murió por nuestros pecados, conforme a las Escrituras; y que fue sepultado, y que resucitó al tercer día, conforme a las Escrituras."{" "}
                    <span className="scripture-ref">
                      1 Corintios 15:3-4
                    </span>
                  </div>
                  <p>
                    <strong>
                      5. Los Evangelios:
                    </strong>
                    {" "}Aunque algunos cuestionan detalles específicos, la mayoría de los historiadores reconocen que los evangelios contienen un núcleo histórico sustancial.
                  </p>
                  <p>
                    <strong>
                      6. El criterio de dificultad:
                    </strong>
                    {" "}Los evangelios contienen detalles embarazosos (como la traición de Judas o las negaciones de Pedro) que difícilmente habrían sido inventados.
                  </p>
                  <p>
                    El historiador no cristiano Bart Ehrman afirma: «La opinión de que Jesús existió está sostenida por prácticamente cada experto en el planeta». La teoría del mito de Jesús carece de credibilidad académica seria.
                  </p>
                </div>
              </div>
            </div>
            <div className={`question-card fade-in-up${p.abierta === 4 ? ' active' : ''}`} style={p.v.aparecer('pregunta-4', 20, 0.6, 0)} ref={p.v.observar('pregunta-4')}>
              <div className="question-header" onClick={() => p.alternar(4)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar(4))} aria-expanded={p.abierta === 4}>
                <span className="question-num">
                  05
                </span>
                <h3 className="question-title">
                  ¿No son todas las religiones esencialmente lo mismo?
                </h3>
                <div className="question-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="q-chev">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <div className="question-body" style={{ maxHeight: p.alto(4) }}>
                <div className="question-body-inner" ref={p.refInterior(4)}>
                  <p>
                    Aunque las tradiciones religiosas del mundo comparten algunos valores morales comunes, difieren fundamentalmente en sus afirmaciones centrales sobre la naturaleza de Dios, la humanidad y la salvación:
                  </p>
                  <p>
                    <strong>
                      1. Concepciones diferentes de Dios:
                    </strong>
                    {" "}El cristianismo afirma un Dios personal y trinitario; el islam enseña un monoteísmo estricto; el hinduismo abarca desde el monoteísmo hasta el politeísmo; el budismo tradicional es no teísta; el taoísmo ve lo divino como un principio impersonal.
                  </p>
                  <p>
                    <strong>
                      2. Visiones opuestas de Jesús:
                    </strong>
                    {" "}Para los cristianos, Jesús es Dios encarnado y salvador; para los musulmanes, un profeta pero no divino; para hindúes, posiblemente un avatar entre muchos; para budistas, potencialmente un maestro iluminado.
                  </p>
                  <div className="scripture">
                    "Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí."{" "}
                    <span className="scripture-ref">
                      Juan 14:6
                    </span>
                  </div>
                  <p>
                    <strong>
                      3. Caminos incompatibles hacia la salvación:
                    </strong>
                    {" "}El cristianismo enseña la salvación por gracia mediante la fe en Cristo; el islam enfatiza la sumisión a Alá y las buenas obras; el hinduismo generalmente enfatiza el karma y la reencarnación; el budismo busca la liberación del sufrimiento a través del Noble Camino Óctuple.
                  </p>
                  <p>
                    <strong>
                      4. Diferentes visiones del problema humano:
                    </strong>
                    {" "}El cristianismo identifica el pecado como la separación de Dios; el budismo ve la ignorancia y el deseo como la raíz del sufrimiento; el hinduismo identifica el apego y la ilusión como los problemas fundamentales.
                  </p>
                  <p>
                    <strong>
                      5. Afirmaciones exclusivas:
                    </strong>
                    {" "}Muchas religiones hacen afirmaciones que, por lógica, no pueden ser simultáneamente verdaderas. Si Jesús es Dios encarnado como afirma el cristianismo, entonces las religiones que niegan su divinidad están equivocadas en ese punto central.
                  </p>
                  <p>
                    Como observó G. K. Chesterton: «La verdad es que las grandes religiones del mundo no solo difieren en detalles pequeños, sino que son absolutamente distintas en la atmósfera y la actitud». El cristianismo no es simplemente una variación de un tema religioso universal, sino que hace afirmaciones únicas sobre la naturaleza de Dios, la condición humana y el camino hacia Dios.
                  </p>
                </div>
              </div>
            </div>
            <div className={`question-card fade-in-up${p.abierta === 5 ? ' active' : ''}`} style={p.v.aparecer('pregunta-5', 20, 0.6, 0)} ref={p.v.observar('pregunta-5')}>
              <div className="question-header" onClick={() => p.alternar(5)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar(5))} aria-expanded={p.abierta === 5}>
                <span className="question-num">
                  06
                </span>
                <h3 className="question-title">
                  ¿Cómo reconciliar la ciencia y la fe cristiana?
                </h3>
                <div className="question-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="q-chev">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <div className="question-body" style={{ maxHeight: p.alto(5) }}>
                <div className="question-body-inner" ref={p.refInterior(5)}>
                  <p>
                    Lejos de ser enemigos naturales, la ciencia y la fe cristiana pueden coexistir armoniosamente. A lo largo de la historia, muchos grandes científicos han sido cristianos devotos, viendo en el orden natural un reflejo de la racionalidad divina.
                  </p>
                  <p>
                    <strong>
                      1. Dominios complementarios:
                    </strong>
                    {" "}La ciencia y la fe abordan diferentes tipos de preguntas. La ciencia se ocupa del «cómo» de los procesos naturales, mientras que la fe responde al «porqué» del propósito y del significado. Como señaló Stephen Jay Gould, representan «magisterios no superpuestos».
                  </p>
                  <div className="scripture">
                    "Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos. Un día emite palabra a otro día, y una noche a otra noche declara sabiduría."{" "}
                    <span className="scripture-ref">
                      Salmo 19:1-2
                    </span>
                  </div>
                  <p>
                    <strong>
                      2. Compatibilidad histórica:
                    </strong>
                    {" "}Figuras clave en el desarrollo científico como Nicolás Copérnico, Johannes Kepler, Isaac Newton, Michael Faraday y James Clerk Maxwell eran cristianos que veían sus descubrimientos como reveladores de la mente de Dios.
                  </p>
                  <p>
                    <strong>
                      3. Variedad de interpretaciones:
                    </strong>
                    {" "}Existen diversas perspectivas cristianas sobre cuestiones como la edad de la Tierra o la evolución. Algunos adoptan interpretaciones literales de Génesis, mientras otros ven los relatos de la creación como expresiones teológicas compatibles con descubrimientos científicos modernos.
                  </p>
                  <p>
                    <strong>
                      4. Fundamentos filosóficos:
                    </strong>
                    {" "}La cosmovisión cristiana, con su énfasis en un Dios racional que creó un universo comprensible, proporcionó el marco filosófico para el desarrollo de la ciencia moderna. La expectativa de orden, regularidad y comprensibilidad en la naturaleza surge naturalmente de la creencia en un Creador racional.
                  </p>
                  <p>
                    <strong>
                      5. El paradigma de la humildad:
                    </strong>
                    {" "}Tanto la ciencia como la fe cristiana auténtica valoran la humildad intelectual. La ciencia reconoce sus propias limitaciones y la naturaleza provisional de sus conclusiones, mientras que la fe reconoce los misterios divinos que trascienden la comprensión humana.
                  </p>
                  <p>
                    Como observó Francis Collins, director del Proyecto Genoma Humano y cristiano comprometido: «La ciencia es la única forma de entender el mundo natural, y la fe cristiana es la única forma de entrar en una relación personal con Dios. Las dos son enteramente compatibles, dado que Dios se ha revelado tanto a través del libro de las Escrituras como del libro de la naturaleza».
                  </p>
                </div>
              </div>
            </div>
            <div className={`question-card fade-in-up${p.abierta === 6 ? ' active' : ''}`} style={p.v.aparecer('pregunta-6', 20, 0.6, 0)} ref={p.v.observar('pregunta-6')}>
              <div className="question-header" onClick={() => p.alternar(6)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar(6))} aria-expanded={p.abierta === 6}>
                <span className="question-num">
                  07
                </span>
                <h3 className="question-title">
                  ¿Por qué hay tantas denominaciones cristianas si la verdad es una?
                </h3>
                <div className="question-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="q-chev">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <div className="question-body" style={{ maxHeight: p.alto(6) }}>
                <div className="question-body-inner" ref={p.refInterior(6)}>
                  <p>
                    La multiplicidad de denominaciones cristianas representa un desafío apologético frecuente. Sin embargo, un análisis más profundo revela varios factores que ayudan a contextualizar esta realidad:
                  </p>
                  <p>
                    <strong>
                      1. Unidad en lo esencial:
                    </strong>
                    {" "}A pesar de sus diferencias, las principales denominaciones cristianas históricas mantienen acuerdo en las doctrinas centrales expresadas en los credos ecuménicos: la Trinidad, la encarnación, la muerte y resurrección de Cristo, y la salvación por gracia mediante la fe.
                  </p>
                  <div className="scripture">
                    "Un cuerpo, y un Espíritu, como fuisteis también llamados en una misma esperanza de vuestra vocación; un Señor, una fe, un bautismo, un Dios y Padre de todos, el cual es sobre todos, y por todos, y en todos."{" "}
                    <span className="scripture-ref">
                      Efesios 4:4-6
                    </span>
                  </div>
                  <p>
                    <strong>
                      2. Diversidad en lo no esencial:
                    </strong>
                    {" "}Muchas divisiones denominacionales se relacionan con diferencias en gobierno eclesiástico, prácticas sacramentales, énfasis teológicos o interpretaciones de pasajes bíblicos ambiguos. Como observó Agustín: "En lo esencial, unidad; en lo no esencial, libertad; en todo, caridad."
                  </p>
                  <p>
                    <strong>
                      3. Factores históricos y culturales:
                    </strong>
                    {" "}Muchas divisiones reflejan contextos históricos específicos, influencias culturales, o circunstancias políticas más que desacuerdos teológicos profundos. Las iglesias nacionales europeas, por ejemplo, a menudo surgieron de necesidades políticas tanto como de convicciones doctrinales.
                  </p>
                  <p>
                    <strong>
                      4. La condición humana:
                    </strong>
                    {" "}Las divisiones también reflejan la realidad del pecado y las limitaciones humanas. Pablo mismo reconoció esta tendencia en la iglesia primitiva de Corinto, donde algunos seguían a Pablo, otros a Apolos, y otros a Cefas.
                  </p>
                  <p>
                    <strong>
                      5. Compensaciones positivas:
                    </strong>
                    {" "}La diversidad denominacional, aunque imperfecta, ha permitido diferentes expresiones culturales de fe, diversos énfasis teológicos que enriquecen la comprensión global, y protección contra la corrupción universal que podría afectar a una estructura monolítica.
                  </p>
                  <p>
                    Como señaló C. S. Lewis en{" "}
                    <em>
                      Mero cristianismo
                    </em>
                    , las denominaciones son como habitaciones en una casa grande. «La habitación donde entres primero es donde debes estar por ahora… Pero desde esa habitación tienes acceso a toda la casa. Si puedes, una vez entrado en tu habitación, ser amable con quienes escogieron puertas diferentes y reconocer que sus habitaciones son habitaciones, entonces comenzarás a descubrir si esa sala mayor, la sala de todos, es para ti».
                  </p>
                </div>
              </div>
            </div>
            <div className={`question-card fade-in-up${p.abierta === 7 ? ' active' : ''}`} style={p.v.aparecer('pregunta-7', 20, 0.6, 0)} ref={p.v.observar('pregunta-7')}>
              <div className="question-header" onClick={() => p.alternar(7)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar(7))} aria-expanded={p.abierta === 7}>
                <span className="question-num">
                  08
                </span>
                <h3 className="question-title">
                  Si Dios es omnisciente y conoce el futuro, ¿tenemos realmente libre albedrío?
                </h3>
                <div className="question-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="q-chev">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <div className="question-body" style={{ maxHeight: p.alto(7) }}>
                <div className="question-body-inner" ref={p.refInterior(7)}>
                  <p>
                    La aparente tensión entre la omnisciencia divina y el libre albedrío humano representa uno de los desafíos filosóficos más profundos de la teología. Sin embargo, existen varios enfoques que sugieren que ambas realidades pueden coexistir:
                  </p>
                  <p>
                    <strong>
                      1. Conocimiento no implica causación:
                    </strong>
                    {" "}El conocimiento previo de Dios no necesariamente causa nuestras decisiones. Saber que algo sucederá no es lo mismo que hacer que suceda. Un observador en una colina que ve dos autos dirigiéndose hacia una intersección puede saber que chocarán, pero ese conocimiento no causa el accidente.
                  </p>
                  <div className="scripture">
                    "Elegid hoy a quién sirváis; si a los dioses a quienes sirvieron vuestros padres... o a los dioses de los amorreos... pero yo y mi casa serviremos a Jehová."{" "}
                    <span className="scripture-ref">
                      Josué 24:15
                    </span>
                  </div>
                  <p>
                    <strong>
                      2. La perspectiva eterna de Dios:
                    </strong>
                    {" "}Dios existe fuera del tiempo y ve toda la historia simultáneamente. Su conocimiento de nuestras decisiones futuras es comparable a alguien que ve toda una carretera desde una montaña, mientras el viajero en el camino solo ve el tramo inmediato. Esta perspectiva eterna permite que Dios conozca decisiones que para nosotros aún son libremente elegidas.
                  </p>
                  <p>
                    <strong>
                      3. La compatibilidad filosófica:
                    </strong>
                    {" "}Filósofos como Alvin Plantinga han argumentado que la omnisciencia divina y el libre albedrío son lógicamente compatibles. La imposibilidad lógica sería que "Dios sabe que X ocurrirá y X no ocurre", pero no que "Dios sabe que X ocurrirá libremente y X ocurre libremente".
                  </p>
                  <p>
                    <strong>
                      4. Testimonio bíblico:
                    </strong>
                    {" "}Las Escrituras constantemente presentan a los humanos como seres moralmente responsables de sus decisiones, al tiempo que afirman la soberanía y omnisciencia divinas. Esta tensión paradójica sugiere una compatibilidad más profunda que nuestras categorías lógicas pueden expresar plenamente.
                  </p>
                  <p>
                    <strong>
                      5. El misterio divino:
                    </strong>
                    {" "}Algunas cuestiones trascienden nuestra capacidad de comprensión completa. Como expresó Agustín: "Si lo comprendes, no es Dios." La aparente paradoja puede reflejar las limitaciones de nuestro entendimiento más que una contradicción real.
                  </p>
                  <p>
                    Como señaló Plantinga: «No hay razón para suponer que lo que Dios puede conocer está limitado por lo que puedo imaginar que él conoce». La fe cristiana mantiene tanto la soberanía y la omnisciencia divinas como la responsabilidad moral humana, reconociendo que el misterio de su interacción puede trascender nuestra comprensión completa, pero no implica una contradicción lógica.
                  </p>
                </div>
              </div>
            </div>
            <div className={`question-card fade-in-up${p.abierta === 8 ? ' active' : ''}`} style={p.v.aparecer('pregunta-8', 20, 0.6, 0)} ref={p.v.observar('pregunta-8')}>
              <div className="question-header" onClick={() => p.alternar(8)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar(8))} aria-expanded={p.abierta === 8}>
                <span className="question-num">
                  09
                </span>
                <h3 className="question-title">
                  ¿Por qué la Biblia contiene pasajes violentos, especialmente en el Antiguo Testamento?
                </h3>
                <div className="question-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="q-chev">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <div className="question-body" style={{ maxHeight: p.alto(8) }}>
                <div className="question-body-inner" ref={p.refInterior(8)}>
                  <p>
                    Los pasajes violentos del Antiguo Testamento, particularmente los que describen el herem o "destrucción total" en las conquistas israelitas, representan un desafío significativo para muchos lectores. Sin embargo, varias consideraciones pueden ayudarnos a entender estos textos en su contexto apropiado:
                  </p>
                  <p>
                    <strong>
                      1. Contextualización histórica:
                    </strong>
                    {" "}El Antiguo Testamento refleja un período histórico brutal donde la supervivencia nacional frecuentemente dependía de la fuerza militar. Los mandatos divinos deben entenderse dentro del contexto de las brutales realidades geopolíticas del antiguo Cercano Oriente.
                  </p>
                  <div className="scripture">
                    "Porque mis pensamientos no son vuestros pensamientos, ni vuestros caminos mis caminos, dijo Jehová. Como son más altos los cielos que la tierra, así son mis caminos más altos que vuestros caminos, y mis pensamientos más que vuestros pensamientos."{" "}
                    <span className="scripture-ref">
                      Isaías 55:8-9
                    </span>
                  </div>
                  <p>
                    <strong>
                      2. Revelación progresiva:
                    </strong>
                    {" "}La Biblia presenta una revelación progresiva que culmina en Cristo. Jesús mismo reinterpreta aspectos de la ley mosaica ("Habéis oído... pero yo os digo") y enfatiza el amor incluso hacia los enemigos, proporcionando la lente definitiva para interpretar textos anteriores.
                  </p>
                  <p>
                    <strong>
                      3. Propósito moral y teológico:
                    </strong>
                    {" "}Los mandatos de destrucción se dirigen específicamente contra culturas cananeas involucradas en prácticas como el sacrificio infantil. Representaban juicios divinos limitados contra una corrupción moral extrema, no una licencia general para la violencia.
                  </p>
                  <p>
                    <strong>
                      4. Lectura literaria apropiada:
                    </strong>
                    {" "}Los estudiosos señalan que las narrativas de conquista emplean hipérbole literaria común en los relatos de guerra antiguos. La evidencia arqueológica y las narrativas posteriores sugieren que la destrucción no fue tan completa como sugiere el lenguaje retórico.
                  </p>
                  <p>
                    <strong>
                      5. La cruz como clave hermenéutica:
                    </strong>
                    {" "}En la cruz, Dios mismo absorbe la violencia en lugar de infligirla. Cristo revela que el camino divino definitivo no es la conquista violenta sino el sacrificio redentor. Como señaló Miroslav Volf: "La cruz es el fin de la violencia sagrada."
                  </p>
                  <p>
                    Como observó el teólogo N. T. Wright: «La Biblia no es un libro de recetas de moralidad atemporal, sino la historia de cómo Dios hizo pacto con un pueblo específico con el propósito final de redimir a toda la creación». Los pasajes violentos representan etapas específicas en esta narrativa más amplia, que debe leerse a la luz de su culminación en Cristo, quien rechazó la violencia incluso ante sus propios enemigos.
                  </p>
                </div>
              </div>
            </div>
            <div className={`question-card fade-in-up${p.abierta === 9 ? ' active' : ''}`} style={p.v.aparecer('pregunta-9', 20, 0.6, 0)} ref={p.v.observar('pregunta-9')}>
              <div className="question-header" onClick={() => p.alternar(9)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), p.alternar(9))} aria-expanded={p.abierta === 9}>
                <span className="question-num">
                  10
                </span>
                <h3 className="question-title">
                  ¿Cómo puede la resurrección de Jesús ser históricamente creíble?
                </h3>
                <div className="question-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="q-chev">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
              <div className="question-body" style={{ maxHeight: p.alto(9) }}>
                <div className="question-body-inner" ref={p.refInterior(9)}>
                  <p>
                    La resurrección de Jesús es la afirmación central del cristianismo. Aunque involucra un evento sobrenatural, existe un caso histórico sólido que apoya su credibilidad, basado en varios hechos bien establecidos:
                  </p>
                  <p>
                    <strong>
                      1. La tumba vacía:
                    </strong>
                    {" "}Incluso los críticos tempranos del cristianismo admitían que la tumba estaba vacía, ofreciendo explicaciones alternativas (como el robo del cuerpo) en lugar de negar el hecho básico. Si las autoridades hubieran tenido el cuerpo, podrían haber aplastado fácilmente el movimiento cristiano exhibiéndolo.
                  </p>
                  <div className="scripture">
                    "Pero el ángel, respondiendo, dijo a las mujeres: No temáis vosotras; porque yo sé que buscáis a Jesús, el que fue crucificado. No está aquí, pues ha resucitado, como dijo. Venid, ved el lugar donde fue puesto el Señor."{" "}
                    <span className="scripture-ref">
                      Mateo 28:5-6
                    </span>
                  </div>
                  <p>
                    <strong>
                      2. Las apariciones post-mortem:
                    </strong>
                    {" "}Múltiples testigos, en diferentes ocasiones y circunstancias, afirmaron haber visto a Jesús resucitado. Pablo enumera estos testigos en 1 Corintios 15, incluyendo un grupo de más de 500 personas, muchas de las cuales aún vivían cuando escribió. Las alucinaciones colectivas no explican adecuadamente estas diversas experiencias.
                  </p>
                  <p>
                    <strong>
                      3. La transformación de los discípulos:
                    </strong>
                    {" "}Los seguidores de Jesús pasaron de estar aterrorizados y escondidos tras la crucifixión a proclamar audazmente su resurrección, incluso ante amenazas de tortura y muerte. Este cambio radical requiere una explicación convincente.
                  </p>
                  <p>
                    <strong>
                      4. El origen de la iglesia cristiana:
                    </strong>
                    {" "}El movimiento cristiano emergió en Jerusalén, precisamente donde las afirmaciones sobre la resurrección podrían haber sido más fácilmente refutadas si fueran falsas. Sin embargo, miles de judíos se convirtieron en el corazón del judaísmo del primer siglo.
                  </p>
                  <p>
                    <strong>
                      5. La veneración del domingo:
                    </strong>
                    {" "}Los primeros cristianos, siendo judíos devotos, cambiaron su día de adoración del sábado al domingo (primer día de la semana). Un cambio tan significativo en la práctica religiosa judía requiere un evento transformador que ocurriera en domingo.
                  </p>
                  <p>
                    Como concluye N. T. Wright después de un extenso análisis histórico: «La única explicación que hace justicia a todos los hechos es que Jesús realmente fue resucitado corporalmente de entre los muertos». Incluso el historiador agnóstico Gerd Lüdemann admite: «Puede establecerse como un hecho históricamente cierto que Pedro y los discípulos tuvieron experiencias después de la muerte de Jesús, en las que Jesús se les apareció como el Cristo resucitado».
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="book-section">
            <div className="section-title">
              <h2>
                Recursos recomendados
              </h2>
              <p>
                Obras fundamentales para profundizar en la apología cristiana
              </p>
            </div>
            <div className="book-container">
              <div className="book-card fade-in-up" style={p.v.aparecer('bloque-3', 20, 0.6, 0)} ref={p.v.observar('bloque-3')}>
                <div className="book-category classic">
                  Clásico
                </div>
                <div className="book-image">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <div className="book-content">
                  <h3 className="book-title">
                    Mero cristianismo
                  </h3>
                  <p className="book-author">
                    C. S. Lewis
                  </p>
                  <p className="book-description">
                    Desarrollado a partir de una serie de charlas radiofónicas durante la Segunda Guerra Mundial, este libro presenta una defensa racional de la fe cristiana basada en la ley moral y el anhelo humano universal de justicia y significado.
                  </p>
                  <a href="https://ibitibi.org/wp-content/uploads/2017/03/MeroCristianismoC.S.Lewis_.pdf" className="book-link">
                    Más información
                  </a>
                </div>
              </div>
              <div className="book-card fade-in-up" style={p.v.aparecer('bloque-4', 20, 0.6, 0)} ref={p.v.observar('bloque-4')}>
                <div className="book-category classic">
                  Clásico
                </div>
                <div className="book-image">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <div className="book-content">
                  <h3 className="book-title">
                    El problema del dolor
                  </h3>
                  <p className="book-author">
                    C. S. Lewis
                  </p>
                  <p className="book-description">
                    Lewis aborda uno de los mayores obstáculos para la fe: la existencia del sufrimiento. Explora cómo un Dios bueno y omnipotente puede permitir el dolor, ofreciendo una perspectiva cristiana profundamente reflexiva.
                  </p>
                  <a href="https://peregrinodeloabsoluto.wordpress.com/wp-content/uploads/2020/06/el-problema-del-dolor-clive-staples-lewis.pdf" className="book-link">
                    Más información
                  </a>
                </div>
              </div>
              <div className="book-card fade-in-up" style={p.v.aparecer('bloque-5', 20, 0.6, 0)} ref={p.v.observar('bloque-5')}>
                <div className="book-category classic">
                  Clásico
                </div>
                <div className="book-image">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <div className="book-content">
                  <h3 className="book-title">
                    Guía Holman
                  </h3>
                  <p className="book-author">
                    Doug Powell
                  </p>
                  <p className="book-description">
                    A través de la{" "}
                    <em>
                      Guía Holman de apologética cristiana
                    </em>
                    , el lector podrá conocer las diversas maneras que idearon los cristianos para comunicar a otras personas el valor de su fe y su esperanza, apoyándose en la razón y las evidencias. Este es un libro de apologética (disciplina que expone las pruebas y los fundamentos de la fe cristiana) con un enfoque diferente. Doug Powell recoge una larga tradición de enfoques apologéticos y los presenta para nuestros días.
                  </p>
                  <a href="https://www.elolivo.net/LIBROS/Powell-GuiaHolmanDeApologeticaCristiana.pdf" className="book-link">
                    Más información
                  </a>
                </div>
              </div>
              <div className="book-card fade-in-up" style={p.v.aparecer('bloque-6', 20, 0.6, 0)} ref={p.v.observar('bloque-6')}>
                <div className="book-category contemporary">
                  Contemporáneo
                </div>
                <div className="book-image">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <div className="book-content">
                  <h3 className="book-title">
                    Evidencia que exige un veredicto
                  </h3>
                  <p className="book-author">
                    Josh McDowell y Sean McDowell
                  </p>
                  <p className="book-description">
                    Una obra exhaustiva que presenta evidencias históricas, textuales y arqueológicas para la fiabilidad de las Escrituras y las afirmaciones del cristianismo, equipando a los creyentes para defender su fe.
                  </p>
                  <a href="https://ibvictoria.cl/wp-content/uploads/2013/07/josh-mcdowell-evidencia-que-exige-un-veredicto-libro-completo.pdf" className="book-link">
                    Más información
                  </a>
                </div>
              </div>
              <div className="book-card fade-in-up" style={p.v.aparecer('bloque-7', 20, 0.6, 0)} ref={p.v.observar('bloque-7')}>
                <div className="book-category contemporary">
                  Contemporáneo
                </div>
                <div className="book-image">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <div className="book-content">
                  <h3 className="book-title">
                    El caso de Cristo
                  </h3>
                  <p className="book-author">
                    Lee Strobel
                  </p>
                  <p className="book-description">
                    Un ex periodista legal y ateo narra su investigación sobre la evidencia histórica de Jesús, entrevistando a expertos en diversos campos para examinar la credibilidad de los evangelios y la resurrección.
                  </p>
                  <a href="https://tesoroscristianos.co/wp-content/uploads/2020/07/Lee-Strobel-El-Caso-del-Jesus-Verdadero.pdf" className="book-link">
                    Más información
                  </a>
                </div>
              </div>
              <div className="book-card fade-in-up" style={p.v.aparecer('bloque-8', 20, 0.6, 0)} ref={p.v.observar('bloque-8')}>
                <div className="book-category classic">
                  Clásico
                </div>
                <div className="book-image">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>
                <div className="book-content">
                  <h3 className="book-title">
                    Introducción a la apologética cristiana
                  </h3>
                  <p className="book-author">
                    Antonio Cruz
                  </p>
                  <p className="book-description">
                    Antonio Cruz Suárez nació en Úbeda, Jaén, España. Es licenciado y doctor en Ciencias Biológicas por la Universidad de Barcelona. También posee un doctorado en Ministerio por la Theological University of America, en Cedar Rapids (Iowa). Ha sido catedrático de bachillerato en Ciencias Naturales y jefe del Seminario de Experimentales. Ha recibido reconocimientos de la Universidad Autónoma de Honduras, la Universidad Autónoma de Yucatán (México) y la Universidad Mariano Gálvez de Guatemala. Fue profesor del Centro de Estudios Teológicos en Barcelona. Asimismo, trabajó en la FLET (Facultad Latinoamericana de Estudios Teológicos), en el área de maestría. Ha impartido seminarios, conferencias y predicaciones en centenares de iglesias e instituciones religiosas en España, Canadá, Estados Unidos y toda Latinoamérica.
                  </p>
                  <a href="https://www.academia.edu/119762785/Introducción_a_la_Apologética_Cristiana_Antonio_Cruz" className="book-link">
                    Más información
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="testimonial-section">
          <div className="container">
            <div className="testimonial-container fade-in-up" style={p.v.aparecer('bloque-9', 20, 0.6, 0)} ref={p.v.observar('bloque-9')}>
              <div className="testimonial-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                  <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                </svg>
              </div>
              <p className="testimonial-text">
                "Estoy convencido de que la verdad puede sostenerse por sí misma, y que el cristianismo no debe evitar el escrutinio riguroso. Al contrario, invita al examen lógico y a la investigación histórica, manteniendo su integridad intelectual mientras ofrece respuestas a las preguntas más profundas de la existencia humana."
              </p>
              <div className="testimonial-author">
                C. S. Lewis
              </div>
              <div className="testimonial-position">
                Autor de{" "}
                <em>
                  Mero cristianismo
                </em>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-section">
          <div className="container cta-content">
            <h2 className="cta-title">
              Prepárate para defender tu fe
            </h2>
            <p className="cta-text">
              Explora nuestros estudios bíblicos en profundidad para estar "siempre preparados para presentar defensa con mansedumbre y reverencia"
            </p>
            <a href="https://www-cslewisinstitute-org.translate.goog/basic-apologetics-course/?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es&_x_tr_pto=tc" className="cta-button">
              Explorar estudios
            </a>
          </div>
        </section>
      </main>
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <h4>
                Acerca de nosotros
              </h4>
              <p>
                Ministerio "La Gloria es del Señor", dedicado a la enseñanza bíblica y la formación espiritual sólida basada en las Escrituras.
              </p>
              <div className="footer-social">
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
            <div className="footer-column">
              <h4>
                Enlaces rápidos
              </h4>
              <ul>
                <li>
                  <a href="/index.html">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="/page/Época de Jesús/estudio-contemporaneo.html">
                    Época de Jesús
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
                  <a href="/page/Época de Jesús/recursos-academicos.html">
                    Estudios de contexto
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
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
