import { useRef, useState, type MouseEvent } from 'react'
import { useClicFuera } from './useClicFuera'
import { MENU_SITIO } from './menuSitio'

const ANCHO_MOVIL = 768

interface Props {
  /** Ruta de la página actual, para marcarla en el menú. */
  actual: string
}

/**
 * Encabezado de las páginas de contenido: logo y menú del sitio.
 * Es el mismo HTML que tenían las páginas viejas (header, .logo, .nav-toggle,
 * .nav-backdrop, nav con .sub-menu), así cada página lo pinta con su propio CSS.
 */
export function EncabezadoSitio({ actual }: Props) {
  const [abierto, setAbierto] = useState(false)
  const [grupoAbierto, setGrupoAbierto] = useState<string | null>(null)
  const nav = useRef<HTMLElement>(null)
  const boton = useRef<HTMLButtonElement>(null)

  const cerrar = () => setAbierto(false)
  useClicFuera([nav, boton], abierto, cerrar)

  // En el celular, tocar un grupo abre su lista en vez de seguir el enlace.
  const alClicGrupo = (evento: MouseEvent, titulo: string) => {
    evento.preventDefault()
    if (window.innerWidth > ANCHO_MOVIL) return
    setGrupoAbierto((g) => (g === titulo ? null : titulo))
  }

  return (
    <header>
      <div className="container header-content">
        <a href="/" className="logo">
          <img src="/images/EMD.png?v=2" alt="Logo EMD" />
          <div className="logo-text">
            Ministerio <span>"La Gloria es del Señor"</span>
          </div>
        </a>
        <button
          ref={boton}
          className="nav-toggle"
          aria-label="Menú"
          aria-expanded={abierto}
          onClick={() => setAbierto((a) => !a)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{ width: '1.3rem', height: '1.3rem' }}
          >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
        <div className={`nav-backdrop${abierto ? ' active' : ''}`} onClick={cerrar} />

        <nav ref={nav} className={abierto ? 'active' : undefined}>
          <ul>
            <li>
              <a href="/">Inicio</a>
            </li>
            {MENU_SITIO.map((grupo) => (
              <li
                key={grupo.titulo}
                className={`menu-item-has-children${grupoAbierto === grupo.titulo ? ' active' : ''}`}
              >
                <a href="#" onClick={(e) => alClicGrupo(e, grupo.titulo)}>
                  {grupo.titulo}
                </a>
                <ul className="sub-menu">
                  {grupo.enlaces.map((enlace) => (
                    <li key={enlace.href}>
                      <a
                        href={enlace.href}
                        className={enlace.href === actual ? 'active' : undefined}
                        aria-current={enlace.href === actual ? 'page' : undefined}
                        onClick={cerrar}
                      >
                        {enlace.texto}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
