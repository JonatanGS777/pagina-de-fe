// Mensajes de error del inicio de sesión, sin Firebase, para probarlos solos.

export function codigoDe(error: unknown): string {
  return typeof error === 'object' && error && 'code' in error ? String(error.code) : ''
}

/** Mensaje para la persona según el código de Firebase. */
export function mensajeDe(codigo: string): string {
  if (codigo === 'auth/network-request-failed') {
    return 'No hay conexión con Google. Revisa tu internet e intenta de nuevo.'
  }
  if (codigo === 'auth/unauthorized-domain') {
    return 'Este dominio no está autorizado para iniciar sesión. Avisa al administrador.'
  }
  return 'No se pudo iniciar sesión. Intenta de nuevo.'
}
