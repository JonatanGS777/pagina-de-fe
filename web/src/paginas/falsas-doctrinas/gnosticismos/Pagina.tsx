import { EncabezadoSitio } from '@/compartido/EncabezadoSitio'
import { BIBLIOGRAFIA } from './contenido'
import { Lectura } from './Lectura'
import { Texto } from './Marcado'

/** Gnosticismo: el estudio completo con índice, búsqueda, tabla comparativa y textos de Nag Hammadi. */
export function Pagina() {
  return (
    <>
      <EncabezadoSitio actual="/page/Falsas Doctrinas/gnosticismos.html" />

      <section className="portada-codice" aria-labelledby="titulo-portada">
        <div className="portada-texto">
          <p className="portada-lugar">Nag Hammadi, 1945</p>
          <h1 id="titulo-portada">El gnosticismo</h1>
          <p className="portada-lema">
            Un análisis de las corrientes gnósticas y su relación con el cristianismo primitivo (siglos I-IV d. C.)
          </p>
          <a href="#introduccion" className="portada-boton">
            Empezar a leer
          </a>
        </div>
        <figure className="portada-lamina">
          <img
            src="/page/Falsas Doctrinas/images/fondo-gnosticismo.webp"
            alt="Rollo y códice abiertos con escritura antigua, rodeados de fragmentos de papiro"
            width={1024}
            height={1024}
          />
        </figure>
      </section>

      <main className="estudio">
        <Lectura />

        <section className="bibliografia" aria-labelledby="titulo-bibliografia">
          <h2 id="titulo-bibliografia">Bibliografía</h2>
          <ul>
            {BIBLIOGRAFIA.map((b) => (
              <li key={b}>
                <Texto texto={b} />
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="pie">
        <p>© 2026 Ministerio "La Gloria es del Señor". Todos los derechos reservados.</p>
      </footer>
    </>
  )
}
