import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { Bookmark, Crown, LoaderCircle, ScrollText, ShieldCheck, Users } from 'lucide-react'
import { auth } from '@/compartido/firebase'
import { atenderRedireccion } from '@/compartido/cuenta'
import { entrarConGoogle } from './iniciar'
import { Lampara } from './Lampara'

const PIEDRAS = [
  { Icono: ScrollText, texto: 'Estudios exegéticos profundos de las Escrituras' },
  { Icono: Users, texto: 'Comunidad de estudiantes de la Palabra' },
  { Icono: Bookmark, texto: 'Seguimiento personalizado de tu progreso' },
  { Icono: Crown, texto: 'Contenido exclusivo para miembros' },
]

type Estado = 'esperando' | 'cargando' | 'entrando'

/** La «G» de Google: Lucide no trae íconos de marcas. */
function MarcaGoogle() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="marca-google">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.7-4.9h-4v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.9l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z" />
    </svg>
  )
}

export function Acceso() {
  const [estado, setEstado] = useState<Estado>('esperando')
  const [error, setError] = useState('')
  const [nombre, setNombre] = useState('')
  const iniciando = useRef(false)
  const escena = useRef<HTMLDivElement>(null)

  const entrar = (quien: string | null) => {
    setNombre(quien?.trim().split(/\s+/)[0] ?? '')
    setEstado('entrando')
    const espera = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 1500
    window.setTimeout(() => window.location.replace('/'), espera)
  }

  // Quien ya tiene sesión pasa directo a la portada.
  useEffect(() => {
    void atenderRedireccion()
    return onAuthStateChanged(auth, (usuario) => {
      if (usuario && !iniciando.current) entrar(usuario.displayName)
    })
  }, [])

  // La luz de la lámpara se inclina un poco hacia el puntero.
  useEffect(() => {
    const el = escena.current
    if (!el || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    let cuadro = 0
    const alMover = (e: PointerEvent) => {
      cancelAnimationFrame(cuadro)
      cuadro = requestAnimationFrame(() => {
        const dx = (e.clientX / window.innerWidth - 0.5) * 2
        const dy = (e.clientY / window.innerHeight - 0.5) * 2
        el.style.setProperty('--inclina-x', dx.toFixed(3))
        el.style.setProperty('--inclina-y', dy.toFixed(3))
      })
    }
    window.addEventListener('pointermove', alMover)
    return () => {
      cancelAnimationFrame(cuadro)
      window.removeEventListener('pointermove', alMover)
    }
  }, [])

  const alEntrar = async () => {
    if (estado !== 'esperando') return
    setError('')
    setEstado('cargando')
    iniciando.current = true
    const resultado = await entrarConGoogle()
    if (resultado.tipo === 'listo') return entrar(resultado.usuario.displayName)
    if (resultado.tipo === 'redirigiendo') return
    iniciando.current = false
    setEstado('esperando')
    if (resultado.tipo === 'error') setError(resultado.mensaje)
  }

  return (
    <div ref={escena} className={`escena${estado === 'entrando' ? ' entrando' : ''}`}>
      <div className="resplandor" aria-hidden="true" />

      <header className="firma">
        <img src="/images/EMD.png?v=2" alt="" />
        <span>Ministerio "La Gloria es del Señor"</span>
      </header>

      <main className="camino">
        <Lampara />

        <figure className="versiculo">
          <blockquote>Lámpara es a mis pies tu palabra, y lumbrera a mi camino.</blockquote>
          <figcaption>Salmos 119:105</figcaption>
        </figure>

        <ol className="piedras" aria-label="Lo que encuentras como miembro">
          {PIEDRAS.map(({ Icono, texto }, i) => (
            <li key={texto} style={{ '--orden': i } as CSSProperties}>
              <span className="piedra" aria-hidden="true">
                <Icono />
              </span>
              <span className="piedra-texto">{texto}</span>
            </li>
          ))}
        </ol>

        <section className="umbral-acceso" aria-labelledby="titulo-acceso">
          <h1 id="titulo-acceso">Acceso exclusivo</h1>
          <p>
            Para acceder a nuestros estudios bíblicos y al contenido exclusivo, regístrate como miembro de
            nuestra comunidad de fe con tu cuenta de Google.
          </p>
          <button className="boton-google" onClick={alEntrar} disabled={estado !== 'esperando'}>
            {estado === 'cargando' ? <LoaderCircle className="girando" aria-hidden /> : <MarcaGoogle />}
            <span>{estado === 'cargando' ? 'Abriendo Google...' : 'Entrar con Google'}</span>
          </button>
          <p className="aviso-error" role="alert">
            {error}
          </p>
          <a className="enlace-admin" href="/admin.html">
            <ShieldCheck aria-hidden />
            Acceso de administrador
          </a>
        </section>
      </main>

      <footer className="pie-acceso">
        <span>© 2026 Ministerio "La Gloria es del Señor"</span>
        <a href="mailto:ministeriolagloriaesdelsenor7@gmail.com">Contacto</a>
        <a
          href="/"
          onClick={(e) => {
            if (window.history.length > 1) {
              e.preventDefault()
              window.history.back()
            }
          }}
        >
          Volver
        </a>
      </footer>

      <div className="llenado" aria-hidden="true" />
      <p className="bienvenida" role="status">
        {estado === 'entrando' ? (nombre ? `Bienvenido, ${nombre}` : 'Bienvenido') : ''}
      </p>
    </div>
  )
}
