// Convertido de page/Época de Jesús/apologia-cristiana.html con web/herramientas/convertir.py.
// Desde aquí se edita a mano: ya no se vuelve a generar.
// Rediseño: las 10 preguntas son un diálogo en el ágora (Agora.tsx, textos en preguntas.tsx).
import { Agora } from './Agora'
import type { EstadoApologia } from './estado'
import { Correo } from '@/compartido/Correo'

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
          <Agora />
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
                  {" "}<Correo />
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
