import { getRedirectResult, signOut } from 'firebase/auth'
import { auth } from './firebase'
import { limpiarAlSalir } from './sesion'

/** Si la página viene de un inicio de sesión por redirección, guarda el perfil. */
export async function atenderRedireccion() {
  try {
    const resultado = await getRedirectResult(auth)
    if (resultado?.user) {
      const { guardarPerfil } = await import('./perfil')
      await guardarPerfil(resultado.user)
    }
  } catch (error) {
    console.error('No se pudo completar el inicio de sesión por redirección', error)
  }
}

/** Cierra la sesión conservando la fecha de ingreso, y recarga la página. */
export async function cerrarSesion() {
  await signOut(auth)
  limpiarAlSalir(localStorage)
  window.location.reload()
}
