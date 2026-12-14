import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Menu } from 'lucide-react'
import { useClicFuera } from '@/compartido/useClicFuera'
import { MENU } from './datos'

const ANCHO_MOVIL = 768

interface Props {
  alTripleClicLogo: () => void
}

export function Encabezado({ alTripleClicLogo }: Props) {
  const [abierto, setAbierto] = useState(false)
  const [grupoAbierto, setGrupoAbierto] = useState<string | null>(null)
  const nav = useRef<HTMLElement>(null)
  const boton = useRef<HTMLButtonElement>(null)
  const clics = useRef({ cuenta: 0, reloj: 0 })
  const cabecera = useRef<HTMLElement>(null)
  // Arriba del todo el encabezado se funde con el cuadro; al bajar se vuelve
  // una franja de madera oscura.
  const [enCuadro, setEnCuadro] = useState(true)

  useEffect(() => {
    const alBajar = () => setEnCuadro(window.scrollY < 24)
    alBajar()
    window.addEventListener('scroll', alBajar, { passive: true })
    return () => window.removeEventListener('scroll', alBajar)
  }, [])

  // La portada sube el cuadro por detrás del encabezado: necesita su alto.
  useEffect(() => {
    const el = cabecera.current
    if (!el) return
    const medir = () =>
      document.documentElement.style.setProperty('--alto-encabezado', `${el.offsetHeight}px`)
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  const cerrar = () => setAbierto(false)
  useClicFuera([nav, boton], abierto, cerrar)

  // Tres clics en el logo en menos de 2 segundos llevan al panel de administración.
  const alClicLogo = () => {
    const c = clics.current
    c.cuenta += 1
    if (c.cuenta === 1) {
      c.reloj = window.setTimeout(() => (c.cuenta = 0), 2000)
    }
    if (c.cuenta === 3) {
      window.clearTimeout(c.reloj)
      c.cuenta = 0
      alTripleClicLogo()
    }
  }

  // En el celular, tocar un grupo abre su lista en vez de seguir el enlace.
  const alClicGrupo = (evento: MouseEvent, titulo: string) => {
    evento.preventDefault()
    if (window.innerWidth > ANCHO_MOVIL) return
    setGrupoAbierto((actual) => (actual === titulo ? null : titulo))
  }

  return (
    <header ref={cabecera} className={enCuadro ? 'en-cuadro' : 'en-madera'}>
      <div className="container header-content">
        <div className="logo" onClick={alClicLogo}>
          <img src="/images/EMD.png?v=2" alt="Logo EMD" />
          <div className="logo-text">
            <div>Ministerio</div>
            <div>"La Gloria es del Señor"</div>
          </div>
        </div>

        <div className="header-actions">
          <button
            ref={boton}
            className="nav-toggle"
            aria-label={abierto ? 'Cerrar el menú' : 'Abrir el menú'}
            aria-expanded={abierto}
            onClick={() => setAbierto((a) => !a)}
          >
            <Menu aria-hidden />
          </button>
        </div>

        <div className={`nav-backdrop${abierto ? ' active' : ''}`} onClick={cerrar} />

        <nav ref={nav} className={abierto ? 'active' : undefined}>
          <ul>
            <li>
              <a href="/">Inicio</a>
            </li>
            {MENU.map((grupo) => (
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
                      <a href={enlace.href}>{enlace.texto}</a>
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
