import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  type User,
} from 'firebase/auth'
import { auth } from '@/compartido/firebase'
import { codigoDe, mensajeDe } from './mensajes'

// Igual que js/firebase-config.js: siempre deja escoger la cuenta.
function proveedor() {
  const p = new GoogleAuthProvider()
  p.addScope('email')
  p.addScope('profile')
  p.setCustomParameters({ prompt: 'select_account' })
  return p
}

/** Códigos con los que la ventana de Google no llegó a abrirse. */
const SIN_VENTANA = ['auth/popup-blocked', 'auth/cancelled-popup-request']
/** Códigos con los que la persona cerró la ventana: no es un error. */
const CERRADA = ['auth/popup-closed-by-user', 'auth/user-cancelled']

export type Resultado =
  | { tipo: 'listo'; usuario: User }
  | { tipo: 'redirigiendo' }
  | { tipo: 'cancelado' }
  | { tipo: 'error'; mensaje: string }

/**
 * Entra con Google en una ventana; si el navegador la bloquea, se va por
 * redirección (como js/auth.js). Al entrar guarda el perfil en Firestore.
 */
export async function entrarConGoogle(): Promise<Resultado> {
  try {
    const { user } = await signInWithPopup(auth, proveedor())
    try {
      const { guardarPerfil } = await import('@/compartido/perfil')
      await guardarPerfil(user)
    } catch (error) {
      // Antes también se dejaba pasar: la sesión vale aunque no se guarde el perfil.
      console.error('No se pudo guardar el perfil', error)
    }
    return { tipo: 'listo', usuario: user }
  } catch (error) {
    const codigo = codigoDe(error)
    if (SIN_VENTANA.includes(codigo)) {
      await signInWithRedirect(auth, proveedor())
      return { tipo: 'redirigiendo' }
    }
    if (CERRADA.includes(codigo)) return { tipo: 'cancelado' }
    console.error('Error al iniciar sesión', error)
    return { tipo: 'error', mensaje: mensajeDe(codigo) }
  }
}
