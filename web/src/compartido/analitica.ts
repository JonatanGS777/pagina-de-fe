import { getAnalytics, isSupported, logEvent } from 'firebase/analytics'
import { app } from './firebase'

/**
 * Firebase Analytics, como js/analytics.js. getAnalytics ya registra la
 * visita (page_view) sola; aquí se agrega el tiempo en la página y hasta
 * dónde bajó el lector, al salir, si estuvo más de 5 segundos.
 */
export async function iniciarAnalitica() {
  if (!(await isSupported())) return
  const analitica = getAnalytics(app)

  const inicio = Date.now()
  let maximo = 0

  window.addEventListener(
    'scroll',
    () => {
      const alto = document.body.scrollHeight - window.innerHeight
      if (alto <= 0) return
      maximo = Math.max(maximo, Math.round((window.scrollY / alto) * 100))
    },
    { passive: true },
  )

  window.addEventListener('pagehide', () => {
    const segundos = Math.round((Date.now() - inicio) / 1000)
    if (segundos <= 5) return
    logEvent(analitica, 'user_engagement', {
      engagement_time_msec: segundos * 1000,
      page_title: document.title,
      max_scroll_percentage: maximo,
    })
  })
}
