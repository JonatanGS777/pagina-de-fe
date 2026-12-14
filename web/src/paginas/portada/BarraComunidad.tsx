import { useCallback, useEffect, useRef, useState } from 'react'
import { Book, CircleHelp, HandHeart, Heart, LoaderCircle, MessageCircle, Users } from 'lucide-react'
import { useClicFuera } from '@/compartido/useClicFuera'

interface Conteo {
  temas: number | null
  comentarios: number | null
}

const SIN_DATOS: Conteo = { temas: null, comentarios: null }

/** Cuenta temas y comentarios del foro directamente en Firestore. */
async function contar(): Promise<Conteo> {
  // Firestore se carga aquí, aparte, para no demorar la portada.
  const [{ collection, collectionGroup, getCountFromServer }, { db }] = await Promise.all([
    import('firebase/firestore'),
    import('@/compartido/basedatos'),
  ])
  const [temas, comentarios] = await Promise.all([
    getCountFromServer(collection(db, 'forumTopics')),
    getCountFromServer(collectionGroup(db, 'comments')),
  ])
  return { temas: temas.data().count, comentarios: comentarios.data().count }
}

function Numero({ valor, cargando }: { valor: number | null; cargando: boolean }) {
  if (cargando && valor === null) {
    return <LoaderCircle className="loading-spinner-sidebar" aria-label="Cargando" />
  }
  return <>{valor === null ? '–' : valor.toLocaleString('es')}</>
}

export function BarraComunidad() {
  const [abierta, setAbierta] = useState(false)
  const [conteo, setConteo] = useState<Conteo>(SIN_DATOS)
  const [cargando, setCargando] = useState(true)
  const barra = useRef<HTMLDivElement>(null)
  const boton = useRef<HTMLButtonElement>(null)
  useClicFuera([barra, boton], abierta, () => setAbierta(false))

  const actualizar = useCallback(async () => {
    setCargando(true)
    try {
      setConteo(await contar())
    } catch (error) {
      console.warn('No se pudieron contar los temas y comentarios del foro', error)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    void actualizar()
  }, [actualizar])

  const alternar = () => {
    if (!abierta) void actualizar()
    setAbierta((a) => !a)
  }

  return (
    <>
      <button
        ref={boton}
        type="button"
        className="community-toggle"
        aria-expanded={abierta}
        aria-controls="barra-comunidad"
        onClick={alternar}
      >
        <Users aria-hidden />
        <span className="toggle-text">Comunidad</span>
      </button>

      <div
        ref={barra}
        id="barra-comunidad"
        className={`community-sidebar${abierta ? ' active' : ''}`}
        aria-hidden={!abierta}
        inert={!abierta}
      >
        <div className="community-content">
          <div className="community-header-sidebar">
            <div className="community-icon-sidebar">
              <Users aria-hidden />
            </div>
            <h3>Comunidad de fe</h3>
            <p>Únete y crece junto a nosotros</p>
          </div>

          <div className="community-features-sidebar">
            <div className="feature-item-sidebar">
              <Book aria-hidden />
              <span>Estudios bíblicos grupales</span>
            </div>
            <div className="feature-item-sidebar">
              <CircleHelp aria-hidden />
              <span>Preguntas y respuestas</span>
            </div>
            <div className="feature-item-sidebar">
              <Heart aria-hidden />
              <span>Testimonios de fe</span>
            </div>
            <div className="feature-item-sidebar">
              <HandHeart aria-hidden />
              <span>Peticiones de oración</span>
            </div>
          </div>

          <div className="community-stats-sidebar">
            <div className="stat-sidebar">
              <span className="stat-number-sidebar">
                <Numero valor={conteo.temas} cargando={cargando} />
              </span>
              <span className="stat-label-sidebar">Temas</span>
            </div>
            <div className="stat-sidebar">
              <span className="stat-number-sidebar">
                <Numero valor={conteo.comentarios} cargando={cargando} />
              </span>
              <span className="stat-label-sidebar">Comentarios</span>
            </div>
            <div className="stat-sidebar">
              <span className="stat-number-sidebar">1</span>
              <span className="stat-label-sidebar">En línea</span>
            </div>
          </div>

          <a href="/comunidad" className="community-btn-sidebar">
            <MessageCircle aria-hidden />
            Explorar comunidad
          </a>
        </div>
      </div>
    </>
  )
}
