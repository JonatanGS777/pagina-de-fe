import type { User } from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc, type Timestamp } from 'firebase/firestore'
import { db } from './basedatos'
import { diasEntre } from './sesion'

type FechaGuardada = Timestamp | string | Date

function aFecha(valor: FechaGuardada): Date {
  if (typeof valor === 'string') return new Date(valor)
  if (valor instanceof Date) return valor
  return valor.toDate()
}

/**
 * Crea o actualiza el documento userProfiles/{uid} al iniciar sesión.
 * Es la misma lógica de saveUserData en js/auth.js: suma una visita por
 * día distinto y guarda la fecha de ingreso en localStorage.
 */
export async function guardarPerfil(usuario: User) {
  const ref = doc(db, 'userProfiles', usuario.uid)
  const existente = await getDoc(ref)
  const hoy = new Date().toDateString()

  const datos: Record<string, unknown> = {
    uid: usuario.uid,
    name: usuario.displayName,
    email: usuario.email,
    photoURL: usuario.photoURL,
    lastLogin: serverTimestamp(),
  }

  if (!existente.exists()) {
    const ingreso = new Date(usuario.metadata.creationTime ?? Date.now())
    Object.assign(datos, {
      joinDate: ingreso,
      visitCount: 1,
      lastVisitDate: hoy,
      daysSinceJoining: 0,
      isValidData: true,
    })
    await setDoc(ref, datos)
    localStorage.setItem('joinDate', ingreso.toISOString())
    localStorage.setItem('visitCount', '1')
    localStorage.setItem('lastVisitDate', hoy)
  } else {
    const previo = existente.data()
    if (previo.joinDate) {
      localStorage.setItem('joinDate', aFecha(previo.joinDate).toISOString())
    }
    if (previo.lastVisitDate !== hoy) {
      const visitas = (previo.visitCount || 0) + 1
      datos.visitCount = visitas
      datos.lastVisitDate = hoy
      if (previo.joinDate) {
        datos.daysSinceJoining = diasEntre(aFecha(previo.joinDate), new Date())
        datos.isValidData = true
      }
      localStorage.setItem('visitCount', String(visitas))
      localStorage.setItem('lastVisitDate', hoy)
    }
    await setDoc(ref, datos, { merge: true })
  }

  localStorage.setItem('lastLogin', new Date().toISOString())
  localStorage.setItem('uid', usuario.uid)
  localStorage.setItem('name', usuario.displayName ?? '')
  localStorage.setItem('email', usuario.email ?? '')
  localStorage.setItem('photo', usuario.photoURL ?? '')
  localStorage.setItem('provider', 'Google')
}
