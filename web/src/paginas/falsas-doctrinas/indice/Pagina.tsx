import { BookOpenCheck, GraduationCap, ShieldCheck, Siren } from 'lucide-react'
import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { Territorios } from './Territorios'
import { Rutas } from './Rutas'

const CIFRAS = [
  { valor: '66', texto: 'libros de la Biblia' },
  { valor: 'Más de 150', texto: 'referencias sobre falsas doctrinas' },
  { valor: '8', texto: 'categorías principales' },
  { valor: 'Más de 2.000', texto: 'años de historia' },
]

/** Índice de Falsas Doctrinas: las ocho enseñanzas erróneas, su historia y el camino de regreso. */
export function Pagina() {
  return (
    <>
      <EncabezadoSitio actual="/page/Falsas Doctrinas/falsasdoctrinas.html" />

      <section className="entrada" aria-labelledby="titulo-entrada">
        <div className="entrada-texto">
          <h1 id="titulo-entrada">Falsas doctrinas</h1>
          <p className="entrada-lema">
            Un mapa de las enseñanzas erróneas denunciadas en las Escrituras, trazado desde los tiempos bíblicos hasta
            nuestros días.
          </p>
          <blockquote className="entrada-verso">
            «Amados, no creáis a todo espíritu, sino probad los espíritus si son de Dios.»
            <cite>1 Juan 4:1</cite>
          </blockquote>
          <a href="#doctrinas" className="entrada-boton">
            Ver las doctrinas
          </a>
        </div>
        <ul className="entrada-versos">
          <li>
            <cite>Judas 1:4</cite>«Porque algunos hombres han entrado encubiertamente...»
          </li>
          <li>
            <cite>2 Pedro 2:1</cite>«Pero hubo también falsos profetas entre el pueblo...»
          </li>
        </ul>
        <dl className="cifras">
          {CIFRAS.map((c) => (
            <div key={c.texto}>
              <dt>{c.valor}</dt>
              <dd>{c.texto}</dd>
            </div>
          ))}
        </dl>
      </section>

      <main>
        <section className="seccion-territorios" id="doctrinas" aria-labelledby="titulo-territorios">
          <div className="seccion-cabecera">
            <h2 id="titulo-territorios">Territorios del error</h2>
            <p>Análisis detallado de las principales enseñanzas erróneas denunciadas en las Escrituras</p>
          </div>
          <Territorios />
        </section>

        <section className="seccion-rutas" id="historia" aria-labelledby="titulo-rutas">
          <div className="seccion-cabecera">
            <h2 id="titulo-rutas">Rutas a través de la historia</h2>
            <p>
              Las falsas doctrinas han existido desde los primeros tiempos. La Biblia traza una ruta clara de
              advertencias y ejemplos.
            </p>
          </div>
          <Rutas />
        </section>

        <section className="seccion-regreso" id="aplicaciones" aria-labelledby="titulo-regreso">
          <div className="regreso-principal">
            <h2 id="titulo-regreso">El camino de regreso</h2>
            <p className="regreso-sub">
              Cómo identificar y responder a las falsas doctrinas en el contexto contemporáneo
            </p>
            <div className="regreso-bereanos">
              <BookOpenCheck aria-hidden />
              <div>
                <h3>Discernimiento bíblico</h3>
                <p>
                  El fundamento para combatir las falsas doctrinas es un conocimiento sólido de las Escrituras. Como los
                  bereanos en Hechos 17:11, debemos escudriñar diariamente las Escrituras para verificar si las
                  enseñanzas son verdaderas. El discernimiento no es opcional; es un mandato bíblico para todo creyente.
                </p>
              </div>
            </div>
          </div>
          <ul className="regreso-pilares">
            <li>
              <GraduationCap aria-hidden />
              <h3>Educación doctrinal</h3>
              <p>Conocimiento sistemático de la sana doctrina según 2 Timoteo 3:16-17 para resistir el error.</p>
            </li>
            <li>
              <ShieldCheck aria-hidden />
              <h3>Liderazgo íntegro</h3>
              <p>Pastores y líderes que sirven con transparencia y rendición de cuentas según 1 Pedro 5:1-4.</p>
            </li>
            <li>
              <Siren aria-hidden />
              <h3>Alertas contemporáneas</h3>
              <p>
                Identificar manifestaciones modernas: teología de la prosperidad, hipergracia, relativismo doctrinal.
              </p>
            </li>
          </ul>
        </section>
      </main>

      <footer className="pie">
        <p>© 2026 Ministerio "La Gloria es del Señor". Todos los derechos reservados.</p>
      </footer>
    </>
  )
}
