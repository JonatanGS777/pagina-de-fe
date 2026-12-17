import { useEffect, useState } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { Bird, Book, HandHeart, Landmark } from 'lucide-react'
import { auth } from '@/compartido/firebase'
import { atenderRedireccion } from '@/compartido/cuenta'
import { BarraComunidad } from './BarraComunidad'
import { Encabezado } from './Encabezado'
import { PanelUsuario } from './PanelUsuario'
import { PiePagina } from './PiePagina'
import { TARJETAS } from './datos'
import { useLuz } from './useLuz'

const abrirAdmin = () => {
  window.location.href = '/admin.html'
}

const CARACTERISTICAS = [
  {
    Icono: Book,
    titulo: 'Enseñanza bíblica',
    texto: 'Nuestras enseñanzas están fundamentadas en la Palabra de Dios, sin añadir ni quitar.',
  },
  {
    Icono: HandHeart,
    titulo: 'Vida de oración',
    texto: 'Enfatizamos la importancia de una relación íntima con Dios a través de la oración.',
  },
  {
    Icono: Landmark,
    titulo: 'Comunidad de fe',
    texto: 'Somos una familia que crece junta en el conocimiento y la gracia de nuestro Señor.',
  },
  {
    Icono: Bird,
    titulo: 'Dirección del Espíritu',
    texto: 'Creemos en la guía continua del Espíritu Santo en nuestras vidas y ministerio.',
  },
]

/** Pantalla mientras Firebase confirma la sesión. */
function Verificando({ saliendo }: { saliendo: boolean }) {
  return (
    <div className={`initial-loading${saliendo ? ' saliendo' : ''}`} role="status">
      <div className="loading-logo">
        <Book aria-hidden />
      </div>
      <div className="loading-text">Verificando acceso...</div>
      <div className="loading-spinner" />
    </div>
  )
}

export function Portada() {
  // undefined: todavía no se sabe; null: sin sesión.
  const [usuario, setUsuario] = useState<User | null | undefined>(undefined)
  const [cargaVisible, setCargaVisible] = useState(true)
  const luz = useLuz()

  useEffect(() => {
    // Solo en desarrollo (npm run dev) y con ?demo: muestra la portada con un
    // usuario de prueba, sin iniciar sesión. Vite lo quita del build.
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('demo')) {
      setUsuario({ displayName: 'Usuario de prueba', email: 'prueba@ejemplo.com', photoURL: null } as User)
      return
    }
    void atenderRedireccion()
    return onAuthStateChanged(auth, setUsuario)
  }, [])

  useEffect(() => {
    if (usuario === null) {
      // Sin sesión: a la página de acceso, como antes.
      const reloj = window.setTimeout(() => window.location.replace('/access.html'), 1000)
      return () => window.clearTimeout(reloj)
    }
    if (usuario) {
      const reloj = window.setTimeout(() => setCargaVisible(false), 500)
      return () => window.clearTimeout(reloj)
    }
  }, [usuario])

  return (
    <>
      {cargaVisible && <Verificando saliendo={Boolean(usuario)} />}

      {usuario && (
        <div className="main-content authenticated">
          <PanelUsuario usuario={usuario} alAbrirAdmin={abrirAdmin} />
          <BarraComunidad />
          <Encabezado alTripleClicLogo={abrirAdmin} />

          <div className="rayo" aria-hidden="true" />
          <main className="scriptorium">
            <section className="umbral" aria-labelledby="titulo-portada">
              <img
                className="umbral-cuadro"
                src="/images/hero-escrituras-antiguas.webp"
                alt=""
                fetchPriority="high"
              />
              <div className="umbral-sombra" />
              <div className="umbral-texto">
                <h1 id="titulo-portada">
                  <span className="umbral-saludo">Bienvenido al Ministerio</span>
                  <span className="umbral-nombre">"La Gloria es del Señor"</span>
                </h1>
                <p>
                  Un espacio dedicado a la enseñanza de la Palabra de Dios para edificación, exhortación y
                  consuelo de la Iglesia del Señor.
                </p>
                <div className="umbral-acciones">
                  <a href="#estudios" className="boton boton-oro">
                    Conoce más
                  </a>
                  <a href="/nuestras-ensenanzas/index.html" className="boton boton-linea">
                    Nuestras enseñanzas
                  </a>
                </div>
              </div>
            </section>

            <section className="salon" id="estudios" aria-labelledby="titulo-estudios">
              <div className="cabecera">
                <h2 id="titulo-estudios">Nuestros estudios bíblicos</h2>
                <p>Descubre recursos profundos para conocer mejor la Palabra de Dios</p>
              </div>
              <div className="pared">
                {TARJETAS.map((tarjeta, i) => (
                  <article
                    key={tarjeta.titulo}
                    ref={luz.iluminar(`cuadro-${i}`)}
                    className={`cuadro${i === 0 ? ' cuadro-mayor' : ''}${luz.encendido(`cuadro-${i}`) ? ' encendido' : ''}`}
                  >
                    <a className="marco" href={tarjeta.href} tabIndex={-1} aria-hidden="true">
                      <img src={tarjeta.imagen} alt="" loading="lazy" />
                    </a>
                    <div className="placa">
                      <h3>{tarjeta.titulo}</h3>
                      <p>{tarjeta.texto}</p>
                      <a href={tarjeta.href} aria-label={`Leer más: ${tarjeta.titulo}`}>
                        Leer más
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <figure
              ref={luz.iluminar('verso')}
              className={`verso${luz.encendido('verso') ? ' encendido' : ''}`}
            >
              <blockquote>
                "Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres; sabiendo
                que del Señor recibiréis la recompensa de la herencia, porque a Cristo el Señor servís."
              </blockquote>
              <figcaption>Colosenses 3:23-24</figcaption>
            </figure>

            <section className="principios" aria-labelledby="titulo-principios">
              <div className="cabecera">
                <h2 id="titulo-principios">Por qué elegirnos</h2>
                <p>Comprometidos con la enseñanza bíblica y la vida en el Espíritu</p>
              </div>
              <ul>
                {CARACTERISTICAS.map(({ Icono, titulo, texto }) => (
                  <li key={titulo}>
                    <Icono aria-hidden />
                    <h3>{titulo}</h3>
                    <p>{texto}</p>
                  </li>
                ))}
              </ul>
            </section>
          </main>

          <PiePagina alAbrirAdmin={abrirAdmin} />
        </div>
      )}
    </>
  )
}
