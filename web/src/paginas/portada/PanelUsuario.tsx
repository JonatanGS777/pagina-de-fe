import { useRef, useState } from 'react'
import type { User } from 'firebase/auth'
import { Bookmark, LogOut, Shield, UserRound } from 'lucide-react'
import { cerrarSesion } from '@/compartido/cuenta'
import { inicial, leerEstadisticas } from '@/compartido/sesion'
import { useClicFuera } from '@/compartido/useClicFuera'

interface Props {
  usuario: User
  alAbrirAdmin: () => void
}

function Avatar({ usuario }: { usuario: User }) {
  const [fotoRota, setFotoRota] = useState(false)
  const foto = usuario.photoURL?.trim()
  if (foto && !fotoRota) {
    return <img src={foto} alt="Tu foto" referrerPolicy="no-referrer" onError={() => setFotoRota(true)} />
  }
  return <div className="default-avatar">{inicial(usuario.displayName)}</div>
}

export function PanelUsuario({ usuario, alAbrirAdmin }: Props) {
  const [abierto, setAbierto] = useState(false)
  const widget = useRef<HTMLDivElement>(null)
  useClicFuera([widget], abierto, () => setAbierto(false))

  const { visitas, dias } = leerEstadisticas(localStorage)

  const salir = async () => {
    if (!window.confirm('¿Estás seguro de que quieres cerrar sesión?')) return
    try {
      await cerrarSesion()
    } catch (error) {
      console.error('No se pudo cerrar la sesión', error)
      window.alert('Error al cerrar sesión. Intenta nuevamente.')
    }
  }

  return (
    <div ref={widget} className={`floating-user-widget authenticated${abierto ? ' active' : ''}`}>
      <button
        type="button"
        className="user-fab"
        aria-label="Abrir tu panel de usuario"
        aria-expanded={abierto}
        onClick={() => setAbierto((a) => !a)}
      >
        <div className="user-fab-avatar">
          <Avatar usuario={usuario} />
        </div>
        <div className="online-indicator" />
      </button>

      <div className="floating-user-panel">
        <div className="user-panel-header">
          <div className="user-avatar-large">
            <Avatar usuario={usuario} />
          </div>
          <div className="user-name-display">{usuario.displayName || 'Usuario'}</div>
          <div className="user-email-display">{usuario.email}</div>
        </div>

        <div className="user-stats">
          <div className="stat">
            <span className="stat-number">{visitas}</span>
            <span className="stat-label">Visitas</span>
          </div>
          <div className="stat">
            <span className="stat-number">{dias}</span>
            <span className="stat-label">Días</span>
          </div>
          <div className="stat">
            <span className="stat-number">Ahora</span>
            <span className="stat-label">Última</span>
          </div>
        </div>

        <div className="user-menu">
          <a href="/auth/profile.html" className="user-menu-item">
            <UserRound aria-hidden />
            <span>Mi perfil</span>
          </a>
          <a href="/comunidad/#/favoritos" className="user-menu-item">
            <Bookmark aria-hidden />
            <span>Mis favoritos</span>
          </a>
          <div className="user-menu-divider" />
          <button type="button" className="user-menu-item admin-access-item" onClick={alAbrirAdmin}>
            <Shield aria-hidden />
            <span>Panel de administración</span>
          </button>
          <div className="user-menu-divider" />
          <button type="button" className="user-menu-item logout-item" onClick={salir}>
            <LogOut aria-hidden />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </div>
    </div>
  )
}
