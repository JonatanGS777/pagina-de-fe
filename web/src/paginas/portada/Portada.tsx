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

          <main>
            <section className="hero" style={{ backgroundImage: "url('/images/hero-escrituras-antiguas.jpg')" }}>
              <div className="hero-glow" />
              <svg className="hero-rays" viewBox="0 0 400 400" aria-hidden="true">
                <g stroke="#e8b64f" strokeWidth="1.4" opacity="0.7">
                  <line x1="40" y1="400" x2="10" y2="0" />
                  <line x1="90" y1="400" x2="90" y2="-10" />
                  <line x1="140" y1="400" x2="180" y2="0" />
                  <line x1="190" y1="400" x2="270" y2="10" />
                  <line x1="240" y1="400" x2="360" y2="30" />
                </g>
                <circle cx="40" cy="400" r="220" fill="none" stroke="#e8b64f" strokeWidth="1" opacity="0.25" />
              </svg>
              <div className="container hero-content">
                <span className="hero-rule" />
                <h1>
                  Bienvenido al Ministerio
                  <br />
                  "La Gloria es del Señor"
                </h1>
                <p>
                  Un espacio dedicado a la enseñanza de la Palabra de Dios para edificación, exhortación y
                  consuelo de la Iglesia del Señor.
                </p>
                <div className="hero-buttons">
                  <a href="#estudios" className="btn">
                    Conoce más
                  </a>
                  <a href="/nuestras-ensenanzas/index.html" className="btn btn-outline">
                    Nuestras enseñanzas
                  </a>
                </div>
              </div>
            </section>

            <section className="sections">
              <div className="container">
                <div className="section-title" id="estudios">
                  <h2>Nuestros estudios bíblicos</h2>
                  <p>Descubre recursos profundos para conocer mejor la Palabra de Dios</p>
                </div>
                <div className="grid">
                  {TARJETAS.map((tarjeta) => (
                    <div className="card" key={tarjeta.titulo}>
                      <div className="card-img">
                        <img src={tarjeta.imagen} alt={tarjeta.titulo} loading="lazy" />
                      </div>
                      <div className="card-content">
                        <h3 className="card-title">{tarjeta.titulo}</h3>
                        <p className="card-text">{tarjeta.texto}</p>
                        <a href={tarjeta.href} className="btn">
                          Leer más
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <figure className="bible-verse">
                  <blockquote className="verse-text">
                    "Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres;
                    sabiendo que del Señor recibiréis la recompensa de la herencia, porque a Cristo el Señor
                    servís."
                  </blockquote>
                  <figcaption className="verse-ref">Colosenses 3:23-24</figcaption>
                </figure>

                <div className="section-title">
                  <h2>Por qué elegirnos</h2>
                  <p>Comprometidos con la enseñanza bíblica y la vida en el Espíritu</p>
                </div>
                <div className="features">
                  {CARACTERISTICAS.map(({ Icono, titulo, texto }) => (
                    <div className="feature" key={titulo}>
                      <Icono aria-hidden />
                      <h3>{titulo}</h3>
                      <p>{texto}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </main>

          <PiePagina alAbrirAdmin={abrirAdmin} />
        </div>
      )}
    </>
  )
}
