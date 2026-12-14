// Convertido de page/Figuras Bíblicas/sacrificios-figuras.html con web/herramientas/convertir.py.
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
      <section className="page-hero">
        <div className="hero-inner">
          <span className="hero-eyebrow">
            Estudio bíblico avanzado
          </span>
          <h1 className="hero-title">
            Tipología de los{" "}
            <em>
              sacrificios
            </em>
            {" "}bíblicos
          </h1>
          <div className="hero-rule" />
          <p className="hero-subtitle">
            Cómo los cinco sacrificios levíticos del Antiguo Testamento prefiguran y encuentran su cumplimiento perfecto en la obra redentora de Jesucristo.
          </p>
        </div>
      </section>
      <main className="page-main">
        <div className={`cornerstone-grid reveal${p.v.visto('r-0') ? ' visible' : ''}`} ref={p.v.observar('r-0')}>
          <div className="cornerstone">
            <div className="cornerstone-icon">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
              </svg>
            </div>
            <h3>
              Fundamento bíblico
            </h3>
            <p>
              El sistema detallado de sacrificios instituido en el Pentateuco y su significado profético en el plan de salvación.
            </p>
          </div>
          <div className="cornerstone">
            <div className="cornerstone-icon">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />
              </svg>
            </div>
            <h3>
              Cumplimiento en Cristo
            </h3>
            <p>
              Cómo cada sacrificio encuentra su realización perfecta en la obra expiatoria de Jesucristo en la cruz.
            </p>
          </div>
          <div className="cornerstone">
            <div className="cornerstone-icon">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v16" />
                <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
              </svg>
            </div>
            <h3>
              Hermenéutica tipológica
            </h3>
            <p>
              Los principios correctos de interpretación tipológica desde una perspectiva protestante evangélica.
            </p>
          </div>
          <div className="cornerstone">
            <div className="cornerstone-icon">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </div>
            <h3>
              Aplicación pastoral
            </h3>
            <p>
              Las implicaciones doctrinales y pastorales de esta enseñanza para la vida de la iglesia y el creyente.
            </p>
          </div>
        </div>
        <section className={`block reveal${p.v.visto('r-1') ? ' visible' : ''}`} ref={p.v.observar('r-1')}>
          <div className="section-header">
            <span className="section-badge">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
              </svg>
              {" "}Los cinco sacrificios levíticos
            </span>
            <h2 className="section-title">
              Sistema sacrificial del Antiguo Testamento
            </h2>
            <div className="section-rule" />
            <p className="section-subtitle">
              Cada sacrificio revelaba un aspecto específico de la obra redentora que Cristo cumpliría perfectamente en la cruz.
            </p>
          </div>
          <div className="offering-grid">
            <div className={`offering-card reveal${p.v.visto('r-2') ? ' visible' : ''}`} ref={p.v.observar('r-2')}>
              <div className="offering-head">
                <div className="offering-icon">
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
                  </svg>
                </div>
                <h3 className="offering-title">
                  El holocausto
                </h3>
              </div>
              <p className="offering-desc">
                El holocausto (heb.{" "}
                <em>
                  olah
                </em>
                , "lo que asciende") era una ofrenda totalmente consumida por el fuego, simbolizando la entrega total y la propiciación perfecta.
              </p>
              <div className="offering-highlight">
                "Cristo nos amó y se entregó a sí mismo por nosotros, ofrenda y sacrificio a Dios en olor fragante."
              </div>
              <p className="offering-desc">
                Prefigura a Cristo en su entrega absoluta al Padre y su carácter de sacrificio propiciatorio aceptable. La completa consunción simbolizaba dedicación total a Dios.
              </p>
              <div className="offering-ref">
                Levítico 1:3–4, 9 · Efesios 5:2
              </div>
            </div>
            <div className={`offering-card reveal${p.v.visto('r-3') ? ' visible' : ''}`} ref={p.v.observar('r-3')}>
              <div className="offering-head">
                <div className="offering-icon">
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
                    <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
                    <path d="M5 21h14" />
                  </svg>
                </div>
                <h3 className="offering-title">
                  La ofrenda vegetal
                </h3>
              </div>
              <p className="offering-desc">
                Compuesta de harina fina, aceite e incienso, sin levadura ni miel. Representaba la vida perfecta sin corrupción, ofrecida como tributo de gratitud.
              </p>
              <div className="offering-highlight">
                "Yo soy el pan de vida; el que a mí viene nunca tendrá hambre."
              </div>
              <p className="offering-desc">
                Prefigura a Cristo en su humanidad perfecta y su ofrecimiento como pan de vida. La ausencia de levadura apunta a la vida sin pecado de Cristo.
              </p>
              <div className="offering-ref">
                Levítico 2:1–3 · Juan 6:35
              </div>
            </div>
            <div className={`offering-card reveal${p.v.visto('r-4') ? ' visible' : ''}`} ref={p.v.observar('r-4')}>
              <div className="offering-head">
                <div className="offering-icon">
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
                  </svg>
                </div>
                <h3 className="offering-title">
                  El sacrificio de paz
                </h3>
              </div>
              <p className="offering-desc">
                Una comida sagrada compartida entre Dios, el sacerdote y el oferente, simbolizando la paz y comunión restaurada.
              </p>
              <div className="offering-highlight">
                "Justificados por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo."
              </div>
              <p className="offering-desc">
                Tipifica a Cristo como nuestro pacificador y mediador de comunión, quien nos reconcilió con el Padre mediante su sangre.
              </p>
              <div className="offering-ref">
                Levítico 3:1–5 · Romanos 5:1
              </div>
            </div>
            <div className={`offering-card reveal${p.v.visto('r-5') ? ' visible' : ''}`} ref={p.v.observar('r-5')}>
              <div className="offering-head">
                <div className="offering-icon">
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                  </svg>
                </div>
                <h3 className="offering-title">
                  Sacrificio por el pecado
                </h3>
              </div>
              <p className="offering-desc">
                Ofrenda expiatoria para pecados involuntarios, donde el inocente cargaba con la culpa de otros mediante la imposición de manos.
              </p>
              <div className="offering-highlight">
                "Jehová cargó en él el pecado de todos nosotros."
              </div>
              <p className="offering-desc">
                El tipo más claro de la muerte expiatoria de Cristo como nuestro sustituto penal, llevando nuestros pecados en su cuerpo.
              </p>
              <div className="offering-ref">
                Levítico 4:3–7 · Isaías 53:6
              </div>
            </div>
            <div className={`offering-card reveal${p.v.visto('r-6') ? ' visible' : ''}`} ref={p.v.observar('r-6')}>
              <div className="offering-head">
                <div className="offering-icon">
                  <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <h3 className="offering-title">
                  Ofrenda por la culpa
                </h3>
              </div>
              <p className="offering-desc">
                Sacrificio de restitución que requería no solo la ofrenda, sino también la reparación del daño más un 20 % adicional.
              </p>
              <div className="offering-highlight">
                "Vino a dar su vida en rescate por muchos."
              </div>
              <p className="offering-desc">
                Prefigura a Cristo como quien satisface completamente las deudas del pecado y restaura lo que fue quebrantado.
              </p>
              <div className="offering-ref">
                Levítico 5:14–6:7 · Marcos 10:45
              </div>
            </div>
          </div>
        </section>
        <div className={`verse-slab reveal${p.v.visto('r-7') ? ' visible' : ''}`} ref={p.v.observar('r-7')}>
          <p className="verse-slab-text">
            "Es imposible que la sangre de toros y de machos cabríos quite los pecados. Por lo tanto, al entrar en el mundo dice: Sacrificio y ofrenda no quisiste; mas me preparaste cuerpo."
          </p>
          <p className="verse-slab-ref">
            Hebreos 10:4–5
          </p>
        </div>
        <section className={`block reveal${p.v.visto('r-8') ? ' visible' : ''}`} ref={p.v.observar('r-8')}>
          <div className="section-header">
            <span className="section-badge">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <circle cx="9" cy="7" r="4" />
              </svg>
              {" "}Teólogos y reformadores
            </span>
            <h2 className="section-title">
              Autores y fuentes protestantes
            </h2>
            <div className="section-rule" />
            <p className="section-subtitle">
              Grandes teólogos que han estudiado y enseñado sobre la tipología sacrificial desde la Reforma.
            </p>
          </div>
          <div className="scholar-grid">
            <div className={`scholar-card reveal${p.v.visto('r-9') ? ' visible' : ''}`} ref={p.v.observar('r-9')}>
              <img src="/page/Figuras Bíblicas/images/gino-iafrancesco.jpg" alt="Gino Iafrancesco" className="scholar-img" />
              <h4 className="scholar-name">
                Gino Iafrancesco
              </h4>
              <p className="scholar-desc">
                Teólogo evangélico contemporáneo que enfatiza la revelación progresiva en la Escritura y la centralidad de Cristo en las tipologías bíblicas.
              </p>
            </div>
            <div className={`scholar-card reveal${p.v.visto('r-10') ? ' visible' : ''}`} ref={p.v.observar('r-10')}>
              <img src="/page/Figuras Bíblicas/images/john-owen.jpg" alt="John Owen" className="scholar-img" />
              <h4 className="scholar-name">
                John Owen
              </h4>
              <p className="scholar-desc">
                Teólogo puritano (1616–1683) que profundizó en la epístola a los Hebreos y la doctrina de la expiación perfecta de Cristo.
              </p>
            </div>
            <div className={`scholar-card reveal${p.v.visto('r-11') ? ' visible' : ''}`} ref={p.v.observar('r-11')}>
              <img src="/page/Figuras Bíblicas/images/charles-spurgeon.jpg" alt="Charles Spurgeon" className="scholar-img" />
              <h4 className="scholar-name">
                Charles Spurgeon
              </h4>
              <p className="scholar-desc">
                "El príncipe de los predicadores" (1834–1892), cuya predicación está llena de ilustraciones de la tipología bíblica con el fin de exaltar a Cristo.
              </p>
            </div>
            <div className={`scholar-card reveal${p.v.visto('r-12') ? ' visible' : ''}`} ref={p.v.observar('r-12')}>
              <img src="/page/Figuras Bíblicas/images/martyn-lloyd-jones.jpg" alt="Martyn Lloyd-Jones" className="scholar-img" />
              <h4 className="scholar-name">
                D. Martyn Lloyd-Jones
              </h4>
              <p className="scholar-desc">
                Predicador galés (1899–1981) que resaltó la obra completa de Cristo prefigurada en el Antiguo Testamento.
              </p>
            </div>
          </div>
          <h3 className="contributions-title">
            Contribuciones principales
          </h3>
          <div className="contribution-list">
            <div className={`contribution-item reveal${p.v.visto('r-13') ? ' visible' : ''}`} ref={p.v.observar('r-13')}>
              <div className="contribution-author">
                John Owen
              </div>
              <blockquote>
                "La repetición de los sacrificios anuales bajo la ley se debía principalmente a que no podían efectuar perfectamente aquello que significaban; pero el único sacrificio de Cristo, de una vez, logró perfectamente lo que ellos representaban."
              </blockquote>
              <p className="contribution-note">
                Respecto a Hebreos 9–10
              </p>
            </div>
            <div className={`contribution-item reveal${p.v.visto('r-14') ? ' visible' : ''}`} ref={p.v.observar('r-14')}>
              <div className="contribution-author">
                Charles Spurgeon
              </div>
              <blockquote>
                "Cristo se ofreció voluntariamente, sin mancha, a Dios por nuestros pecados."
              </blockquote>
              <p className="contribution-note">
                Resumió el significado cristológico de cada ofrenda levítica. Del holocausto dijo lo anterior. De la ofrenda de cereal: "Cristo en su humanidad perfecta, probada y acrisolada, se convierte en el pan de su pueblo."
              </p>
            </div>
            <div className={`contribution-item reveal${p.v.visto('r-15') ? ' visible' : ''}`} ref={p.v.observar('r-15')}>
              <div className="contribution-author">
                Martyn Lloyd-Jones
              </div>
              <blockquote>
                "Dios prometió [la redención] en la antigua dispensación; nos dio tipos y sombras, todas las ceremonias del sacerdocio levítico. Pero Dios dijo: 'Voy a ofrecer un sacrificio perfecto, y cuando Él venga, el pecado será enteramente perdonado.'"
              </blockquote>
            </div>
          </div>
        </section>
        <section className={`block reveal${p.v.visto('r-16') ? ' visible' : ''}`} ref={p.v.observar('r-16')}>
          <div className="section-header">
            <span className="section-badge">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 22h14" />
                <path d="M5 2h14" />
                <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
                <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
              </svg>
              {" "}Marco teológico reformado
            </span>
            <h2 className="section-title">
              Ley y gracia, sustitución penal y justificación
            </h2>
            <div className="section-rule" />
            <p className="section-subtitle">
              Desde la Reforma protestante se desarrolló una interpretación de los sacrificios que enfatiza la suficiencia de Cristo.
            </p>
          </div>
          <div className="chronicle-timeline">
            <div className={`chronicle-row reveal${p.v.visto('r-17') ? ' visible' : ''}`} ref={p.v.observar('r-17')}>
              <span className="chronicle-num">
                I
              </span>
              <div>
                <h3>
                  Sacrificios como parte de la ley ceremonial
                </h3>
                <p>
                  Los reformadores enseñaron que la ley tenía distintas partes: la ley moral (diez mandamientos), la ley civil (para gobernar Israel) y la ley ceremonial (ritos religiosos). Esta última fue considerada sombra temporal cumplida en Cristo y abrogada en la era del nuevo pacto.
                </p>
              </div>
            </div>
            <div className={`chronicle-row reveal${p.v.visto('r-18') ? ' visible' : ''}`} ref={p.v.observar('r-18')}>
              <span className="chronicle-num">
                II
              </span>
              <div>
                <h3>
                  La sustitución penal
                </h3>
                <p>
                  Central en la teología reformada es que Cristo murió en lugar de pecadores, llevando la pena de su pecado. Los sacrificios del Antiguo Testamento ilustraban la transferencia de culpa al sustituto inocente. Calvino destacó que Cristo tomó sobre sí el juicio que nos tocaba.
                </p>
              </div>
            </div>
            <div className={`chronicle-row reveal${p.v.visto('r-19') ? ' visible' : ''}`} ref={p.v.observar('r-19')}>
              <span className="chronicle-num">
                III
              </span>
              <div>
                <h3>
                  La justificación por la fe
                </h3>
                <p>
                  Puesto que Cristo pagó por completo por el pecado y cumplió toda justicia, el pecador es justificado (declarado justo) únicamente al confiar en Cristo. Los reformadores usaron mucho Hebreos para apoyar{" "}
                  <em>
                    solus Christus
                  </em>
                  {" "}y{" "}
                  <em>
                    sola fide
                  </em>
                  .
                </p>
              </div>
            </div>
            <div className={`chronicle-row reveal${p.v.visto('r-20') ? ' visible' : ''}`} ref={p.v.observar('r-20')}>
              <span className="chronicle-num">
                IV
              </span>
              <div>
                <h3>
                  Ley y gracia
                </h3>
                <p>
                  Los reformadores vieron una unidad en la diversidad: la gracia de Cristo operó bajo la ley pero velada. Los santos del Antiguo Testamento tenían a Cristo "en figura", pero con la venida de Cristo se entra en la plenitud y libertad evangélica.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className={`block reveal${p.v.visto('r-21') ? ' visible' : ''}`} ref={p.v.observar('r-21')}>
          <div className="section-header">
            <span className="section-badge">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v16" />
                <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
              </svg>
              {" "}Principios de interpretación
            </span>
            <h2 className="section-title">
              Hermenéutica tipológica protestante
            </h2>
            <div className="section-rule" />
            <p className="section-subtitle">
              Criterios sólidos para una interpretación tipológica responsable, evitando arbitrariedades.
            </p>
          </div>
          <div className="hermeneutic-grid">
            <div className={`hermeneutic-card reveal${p.v.visto('r-22') ? ' visible' : ''}`} ref={p.v.observar('r-22')}>
              <div className="hermeneutic-icon">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3>
                Tipo frente a alegoría
              </h3>
              <p>
                Un tipo bíblico es una persona, institución, objeto o evento{" "}
                <strong>
                  real
                </strong>
                {" "}en el Antiguo Testamento, ordenado por la providencia divina para prefigurar una realidad futura mayor en Cristo o el evangelio.
              </p>
              <p>
                En cambio, una alegoría es una interpretación en la que los detalles históricos se transforman simbólicamente sin base explícita. La Reforma reaccionó contra la tendencia medieval de alegorizar cada pormenor sin control.
              </p>
            </div>
            <div className={`hermeneutic-card reveal${p.v.visto('r-23') ? ' visible' : ''}`} ref={p.v.observar('r-23')}>
              <div className="hermeneutic-icon">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />
                </svg>
              </div>
              <h3>
                Cumplimiento en Cristo
              </h3>
              <p>
                Para que algo sea un tipo legítimo, su cumplimiento (antitipo) se halla en Cristo y la era del nuevo pacto. Los tipos no son meras correspondencias éticas, sino conexiones teológicas en la historia de la salvación.
              </p>
              <p>
                Un principio seguido es:{" "}
                <strong>
                  "El Nuevo Testamento es la guía para entender los tipos del Antiguo Testamento."
                </strong>
                {" "}Siempre que el Nuevo Testamento identifica un tipo, tenemos plena certeza de esa tipología.
              </p>
            </div>
            <div className={`hermeneutic-card reveal${p.v.visto('r-24') ? ' visible' : ''}`} ref={p.v.observar('r-24')}>
              <div className="hermeneutic-icon">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                  <path d="m19 9-5 5-4-4-3 3" />
                </svg>
              </div>
              <h3>
                Correspondencia y escalamiento
              </h3>
              <p>
                Un tipo y su antitipo tienen analogías pero también diferencias. Generalmente, el antitipo es mayor que el tipo. Así el sacrificio de Cristo es infinitamente superior a los de toros y machos cabríos.
              </p>
              <p>
                El intérprete tipológico busca la idea principal que conecta ambas realidades: por ejemplo, la expiación sustitutiva conecta el sacrificio por el pecado con Cristo.
              </p>
            </div>
          </div>
          <div className={`principle-callout reveal${p.v.visto('r-25') ? ' visible' : ''}`} ref={p.v.observar('r-25')}>
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v16" />
              <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
            </svg>
            <p>
              La hermenéutica tipológica protestante trata la Escritura como una unidad centrada en Cristo. No rehúye ver a Cristo en el Antiguo Testamento, pero lo hace con respeto por el sentido bíblico y evita fantasías privadas. Un pasaje importante es{" "}
              <strong>
                Lucas 24:27
              </strong>
              , donde Jesús interpretó "en todas las Escrituras lo que de él decían": esto establece el modelo a seguir.
            </p>
          </div>
        </section>
        <section className={`block reveal${p.v.visto('r-26') ? ' visible' : ''}`} ref={p.v.observar('r-26')}>
          <div className="section-header">
            <span className="section-badge">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
              {" "}Diferencias doctrinales
            </span>
            <h2 className="section-title">
              Rechazo de la perspectiva católica romana
            </h2>
            <div className="section-rule" />
            <p className="section-subtitle">
              Sacrificio único frente a repetición sacramental.
            </p>
          </div>
          <div className="comparison-grid">
            <div className={`comparison-card comparison-card--protestant reveal${p.v.visto('r-27') ? ' visible' : ''}`} ref={p.v.observar('r-27')}>
              <div className="comparison-head">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />
                </svg>
                <h3>
                  Perspectiva protestante
                </h3>
              </div>
              <ul>
                <li>
                  <strong>
                    "Una vez para siempre"
                  </strong>
                  : el sacrificio único e irrepetible de Cristo
                </li>
                <li>
                  La{" "}
                  <strong>
                    Cena del Señor
                  </strong>
                  {" "}es memorial, no acto sacrificial propiciatorio
                </li>
                <li>
                  Énfasis en el{" "}
                  <strong>
                    sacerdocio de todos los creyentes
                  </strong>
                </li>
                <li>
                  La{" "}
                  <strong>
                    suficiencia completa
                  </strong>
                  {" "}de la expiación de Cristo
                </li>
                <li>
                  Hebreos 10:18:{" "}
                  <em>
                    "Donde hay remisión de pecados, no hay más ofrenda por el pecado"
                  </em>
                </li>
              </ul>
            </div>
            <div className={`comparison-card comparison-card--catholic reveal${p.v.visto('r-28') ? ' visible' : ''}`} ref={p.v.observar('r-28')}>
              <div className="comparison-head">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 9h4" />
                  <path d="M12 7v5" />
                  <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
                  <path d="m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9" />
                  <path d="M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14" />
                </svg>
                <h3>
                  Perspectiva católica romana
                </h3>
              </div>
              <ul>
                <li>
                  La misa como un{" "}
                  <strong>
                    "verdadero y propio sacrificio"
                  </strong>
                  {" "}con valor propiciatorio
                </li>
                <li>
                  Repetición o aplicación continua del sacrificio
                </li>
                <li>
                  Sacerdocio sacrificial específico
                </li>
                <li>
                  Doctrinas del purgatorio y méritos
                </li>
                <li>
                  Aplicación gradual de los beneficios de Cristo
                </li>
              </ul>
            </div>
          </div>
          <div className={`rejection-statement reveal${p.v.visto('r-29') ? ' visible' : ''}`} ref={p.v.observar('r-29')}>
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v16" />
              <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
            </svg>
            <p>
              La Confesión de Westminster (1647) rechaza "el llamado sacrificio de la misa" como "contrario a la Escritura", afirmando que el único sacrificio de Cristo ya completó perfectamente la obra de expiación y reconciliación. Juan Wesley, aunque metodista arminiano, concordaba: "Cuya única oblación tiene virtud para siempre".
            </p>
          </div>
        </section>
        <section className={`block reveal${p.v.visto('r-30') ? ' visible' : ''}`} ref={p.v.observar('r-30')}>
          <div className="section-header">
            <span className="section-badge">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              {" "}Tipología cristocéntrica
            </span>
            <h2 className="section-title">
              El Cordero de Dios: síntesis tipológica
            </h2>
            <div className="section-rule" />
            <p className="section-subtitle">
              Por encima de cada categoría específica, la Biblia presenta una figura global: el Cordero de Dios.
            </p>
          </div>
          <div className={`synthesis-intro reveal${p.v.visto('r-31') ? ' visible' : ''}`} ref={p.v.observar('r-31')}>
            <div className="synthesis-icon">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
            </div>
            <h3>
              El cordero pascual
            </h3>
            <p>
              El cordero pascual (Éxodo 12) es una figura directa de Cristo,{" "}
              <strong>
                "nuestra Pascua, que ya fue sacrificada por nosotros"
              </strong>
              {" "}(1 Corintios 5:7). Al igual que su sangre protegió de la muerte y aseguró la liberación de la esclavitud, la sangre de Cristo nos libra de la muerte eterna y de la esclavitud del pecado.
            </p>
            <p>
              Cristo fue crucificado en el tiempo de la Pascua, cumpliendo el tipo con precisión divina. Juan el Bautista, al ver a Jesús, exclamó:{" "}
              <strong>
                "¡He aquí el Cordero de Dios, que quita el pecado del mundo!"
              </strong>
              {" "}(Juan 1:29).
            </p>
          </div>
          <div className="explanation-grid">
            <div className={`explanation-card reveal${p.v.visto('r-32') ? ' visible' : ''}`} ref={p.v.observar('r-32')}>
              <div className="explanation-head">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
                </svg>
                <h4>
                  El holocausto: entrega total
                </h4>
              </div>
              <p>
                Jesús se entregó completamente en obediencia hasta la muerte (Filipenses 2:8). Su perfecta obediencia y disposición a hacer la voluntad del Padre, incluso a costa de entregarse por completo, reflejan la esencia del holocausto.
              </p>
              <blockquote>
                "Yo pongo mi vida, para volverla a tomar. Nadie me la quita, sino que yo de mí mismo la pongo." Juan 10:17–18
              </blockquote>
            </div>
            <div className={`explanation-card reveal${p.v.visto('r-33') ? ' visible' : ''}`} ref={p.v.observar('r-33')}>
              <div className="explanation-head">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
                  <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
                  <path d="M5 21h14" />
                </svg>
                <h4>
                  Ofrenda de cereal: vida sin pecado
                </h4>
              </div>
              <p>
                La ausencia de sangre en esta ofrenda indica que en sí misma no expiaba pecados; de igual modo, la vida perfecta de Cristo por sí sola no nos salva sin la cruz, pero era necesaria para que él fuera un sacrificio sin mancha.
              </p>
              <blockquote>
                "Cristo es como ese pan sin levadura, sincero y verdadero." 1 Corintios 5:7–8
              </blockquote>
            </div>
            <div className={`explanation-card reveal${p.v.visto('r-34') ? ' visible' : ''}`} ref={p.v.observar('r-34')}>
              <div className="explanation-head">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
                </svg>
                <h4>
                  Sacrificio de paz: comunión restaurada
                </h4>
              </div>
              <p>
                En la Última Cena, Jesús instituyó una comida basada en su sacrificio, reflejando el lenguaje de un sacrificio de paz: la iglesia come de los beneficios de la muerte de Cristo en comunión con Dios y entre los hermanos.
              </p>
              <blockquote>
                "Por su sangre, Cristo hizo la paz mediante la sangre de su cruz." Colosenses 1:20
              </blockquote>
            </div>
            <div className={`explanation-card reveal${p.v.visto('r-35') ? ' visible' : ''}`} ref={p.v.observar('r-35')}>
              <div className="explanation-head">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
                <h4>
                  Sacrificio por el pecado: sustitución
                </h4>
              </div>
              <p>
                Cristo fue crucificado "fuera de la puerta" de Jerusalén (Hebreos 13:12), cargando con la maldición (Gálatas 3:13) y experimentando la separación de la comunión para llevar nuestro pecado fuera de la presencia de Dios.
              </p>
              <blockquote>
                "Llevó él mismo nuestros pecados en su cuerpo sobre el madero." 1 Pedro 2:24
              </blockquote>
            </div>
            <div className={`explanation-card reveal${p.v.visto('r-36') ? ' visible' : ''}`} ref={p.v.observar('r-36')}>
              <div className="explanation-head">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <h4>
                  Ofrenda por la culpa: satisfacción total
                </h4>
              </div>
              <p>
                Cristo, al morir, no solo trató nuestro pecado en términos de culpabilidad ante Dios, sino que también saldó por completo nuestra deuda moral. Colosenses 2:14 declara que Dios "anuló el acta de los decretos que había contra nosotros".
              </p>
              <blockquote>
                "Vino para dar su vida en rescate por muchos." Marcos 10:45
              </blockquote>
            </div>
          </div>
        </section>
        <div className={`verse-slab reveal${p.v.visto('r-37') ? ' visible' : ''}`} ref={p.v.observar('r-37')}>
          <p className="verse-slab-text">
            "De manera que la ley ha sido nuestro ayo, para llevarnos a Cristo, a fin de que fuésemos justificados por la fe. Pero venida la fe, ya no estamos bajo ayo."
          </p>
          <p className="verse-slab-ref">
            Gálatas 3:24–25
          </p>
        </div>
        <section className={`block reveal${p.v.visto('r-38') ? ' visible' : ''}`} ref={p.v.observar('r-38')}>
          <div className="section-header">
            <span className="section-badge">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
              </svg>
              {" "}Fuentes académicas
            </span>
            <h2 className="section-title">
              Referencias bibliográficas
            </h2>
            <div className="section-rule" />
            <p className="section-subtitle">
              Fuentes teológicas y académicas que sustentan este estudio.
            </p>
          </div>
          <div className="biblio-grid">
            <div className={`biblio-category reveal${p.v.visto('r-39') ? ' visible' : ''}`} ref={p.v.observar('r-39')}>
              <h4>
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
                </svg>
                {" "}Diccionarios y enciclopedias
              </h4>
              <ul>
                <li>
                  Baker's Evangelical Dictionary of Biblical Theology: "Offerings and Sacrifices" (1996)
                </li>
                <li>
                  Escuelabíblica.com, estudio Levítico 1–7: explicación de las ofrendas y su relación con Efesios 5
                </li>
              </ul>
            </div>
            <div className={`biblio-category reveal${p.v.visto('r-40') ? ' visible' : ''}`} ref={p.v.observar('r-40')}>
              <h4>
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
                {" "}Teólogos reformados clásicos
              </h4>
              <ul>
                <li>
                  Owen, John.{" "}
                  <em>
                    Exposición de Hebreos
                  </em>
                  , vol. VI: sobre la suficiencia del sacrificio de Cristo
                </li>
                <li>
                  Calvino, Juan.{" "}
                  <em>
                    Comentario a Hebreos
                  </em>
                  {" "}e{" "}
                  <em>
                    Institución de la Religión Cristiana
                  </em>
                  {" "}II.7: Cristo "fin de la ley"
                </li>
                <li>
                  Lutero, Martín.{" "}
                  <em>
                    Artículos de Esmalcalda
                  </em>
                  {" "}(1537): denuncia de la misa como contraria al único sacrificio
                </li>
              </ul>
            </div>
            <div className={`biblio-category reveal${p.v.visto('r-41') ? ' visible' : ''}`} ref={p.v.observar('r-41')}>
              <h4>
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
                  <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
                  <path d="M8 6v8" />
                </svg>
                {" "}Predicadores y pastores
              </h4>
              <ul>
                <li>
                  Spurgeon, C. H.{" "}
                  <em>
                    Lectures to my Students
                  </em>
                  {" "}/ comentario devocional en Levítico: resumen tipológico
                </li>
                <li>
                  Lloyd-Jones, D. M.{" "}
                  <em>
                    Vida en Cristo
                  </em>
                  {" "}(estudios en 1 Juan): sobre los tipos levíticos como promesas
                </li>
                <li>
                  Wesley, John. Notas explicativas (Hebreos 10): énfasis en "la virtud de cuyo único sacrificio"
                </li>
              </ul>
            </div>
            <div className={`biblio-category reveal${p.v.visto('r-42') ? ' visible' : ''}`} ref={p.v.observar('r-42')}>
              <h4>
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                  <path d="M22 10v6" />
                  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                </svg>
                {" "}Teología sistemática moderna
              </h4>
              <ul>
                <li>
                  Berkhof, Louis.{" "}
                  <em>
                    Systematic Theology
                  </em>
                  {" "}(1938): capítulos sobre la obra de Cristo y tipología bíblica
                </li>
                <li>
                  Sproul, R. C.{" "}
                  <em>
                    The Truth of the Cross
                  </em>
                  {" "}(2007): enseñanza sobre la expiación "una vez y para siempre"
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <div className={`conclusion-block reveal${p.v.visto('r-43') ? ' visible' : ''}`} ref={p.v.observar('r-43')}>
        <div className="conclusion-inner">
          <span className="section-badge">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
            </svg>
            {" "}Conclusión
          </span>
          <h2 className="section-title">
            El Cordero de Dios: cumplimiento perfecto
          </h2>
          <div className="section-rule" />
          <p className="conclusion-text">
            Desde Génesis hasta Apocalipsis, el cordero sacrificial aparece como el símbolo unificador de la redención. Cristo es el Cordero perfecto que quita el pecado del mundo, cumpliendo todos los tipos y sombras del Antiguo Testamento.
          </p>
          <div className="conclusion-grid">
            <div className="conclusion-point">
              <div className="conclusion-icon">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </div>
              <h4>
                Apreciación de Cristo
              </h4>
              <p>
                Cada sacrificio revela un aspecto de la cruz, aumentando nuestra admiración y gratitud hacia Jesús.
              </p>
            </div>
            <div className="conclusion-point">
              <div className="conclusion-icon">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h4>
                Seguridad de salvación
              </h4>
              <p>
                El sacrificio de Cristo resolvió plenamente el problema del pecado, dándonos paz y seguridad.
              </p>
            </div>
            <div className="conclusion-point">
              <div className="conclusion-icon">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
                  <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
                  <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
                  <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                </svg>
              </div>
              <h4>
                Humildad y confesión
              </h4>
              <p>
                El costo del sacrificio nos muestra la seriedad del pecado y nos lleva al arrepentimiento genuino.
              </p>
            </div>
            <div className="conclusion-point">
              <div className="conclusion-icon">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
                </svg>
              </div>
              <h4>
                Santificación y entrega
              </h4>
              <p>
                Respondemos a la obra completa de Cristo ofreciendo nuestras vidas como sacrificios vivos.
              </p>
            </div>
          </div>
        </div>
      </div>
      <section className="page-main" style={{ paddingTop: "5rem" }}>
        <div className={`verse-slab reveal${p.v.visto('r-44') ? ' visible' : ''}`} style={{ marginTop: "0" }} ref={p.v.observar('r-44')}>
          <p className="verse-slab-text">
            "Y cantaban un nuevo cántico, diciendo: Digno eres de tomar el libro y de abrir sus sellos; porque tú fuiste inmolado, y con tu sangre nos has redimido para Dios, de todo linaje y lengua y pueblo y nación."
          </p>
          <p className="verse-slab-ref">
            Apocalipsis 5:9
          </p>
        </div>
      </section>
      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img src="/images/EMD.png?v=2" alt="Logo EMD" />
              <div>
                <h4>
                  Ministerio EMD
                </h4>
                <span>
                  "La Gloria es del Señor"
                </span>
              </div>
            </div>
            <p className="footer-desc">
              Ministerio dedicado a la enseñanza de la Palabra de Dios para edificación de la iglesia.
            </p>
            <div className="footer-social">
              <a href="https://www.facebook.com/profile.php?id=61577956191110" title="Facebook">
                <svg className="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
                </svg>
              </a>
              {" "}
              <a href="https://www.youtube.com/@escudrinandoelmisteriodedi6877" title="YouTube">
                <svg className="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21.582 7.186a2.5 2.5 0 0 0-1.768-1.768C18.254 5 12 5 12 5s-6.254 0-7.814.418a2.5 2.5 0 0 0-1.768 1.768C2 8.746 2 12 2 12s0 3.254.418 4.814a2.5 2.5 0 0 0 1.768 1.768C5.746 19 12 19 12 19s6.254 0 7.814-.418a2.5 2.5 0 0 0 1.768-1.768C22 15.254 22 12 22 12s0-3.254-.418-4.814ZM10 15V9l5.196 3z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-contact">
            <h4>
              Contacto
            </h4>
            <p>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>
              {" "}ministeriolagloriaesdelsenor7@gmail.com
            </p>
            <p>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
              {" "}+1 787-345-6940
            </p>
            <p>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
              </svg>
              {" "}Ministerio en San Juan, Puerto Rico
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © 2026 Ministerio "La Gloria es del Señor". Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  )
}
