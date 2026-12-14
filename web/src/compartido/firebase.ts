import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

// Solo la app y el inicio de sesión: Firestore va en basedatos.ts y se
// carga aparte, para que la portada abra más rápido.
// Mismo proyecto Firebase que el sitio viejo (js/firebase-config.js) y
// que /comunidad. Las variables VITE_FIREBASE_* están en Vercel y, para
// desarrollo, en web/.env.local (copia de comunidad-app/.env.local).
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
