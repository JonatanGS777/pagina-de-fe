import { useEffect, useRef, useState, type ReactNode } from 'react'
import SENALES_3D from './nube/senales.json'

/*
 * El escáner holográfico: la cabeza (escaneo de Lee Perry-Smith) y la mano derecha como nubes de puntos dibujadas con
 * WebGL, sin librerías. Las nubes las prepara scripts/nube-de-puntos.py. Una línea de escaneo recorre las figuras y
 * las cuatro señales (frente, ojo, oído y palma) se proyectan sobre la pantalla como botones. Con movimiento reducido
 * la imagen queda quieta; si el navegador no tiene WebGL se muestra el dibujo que se pase como «alternativa».
 */

const URL_CABEZA = new URL('./nube/cabeza.bin', import.meta.url).href
const URL_MANO = new URL('./nube/mano.bin', import.meta.url).href

type Vec3 = [number, number, number]
type Figura = { escala: number; x: number; y: number; giro: number; inclinacion: number }

const VERTICES = `
attribute vec3 aPos;
uniform float uGiro, uIncl, uEscala, uAspecto, uEscaneo, uTiempo, uPixel;
uniform vec2 uLugar;
varying float vLuz, vScan;
void main() {
  float c = cos(uGiro), s = sin(uGiro);
  vec3 p = vec3(c * aPos.x + s * aPos.z, aPos.y, -s * aPos.x + c * aPos.z);
  float ci = cos(uIncl), si = sin(uIncl);
  p = vec3(p.x, ci * p.y - si * p.z, si * p.y + ci * p.z);
  p *= uEscala;
  float w = 3.4 - p.z;
  gl_Position = vec4((p.x * 2.2 / uAspecto + uLugar.x * w) , p.y * 2.2 + uLugar.y * w, 0.0, w);
  vScan = exp(-pow((aPos.y - uEscaneo) * 14.0, 2.0));
  vLuz = 0.35 + 0.65 * clamp((p.z / uEscala + 1.0) * 0.5, 0.0, 1.0);
  gl_PointSize = uPixel * (1.4 + 1.6 * vLuz + 2.2 * vScan);
}`

const FRAGMENTOS = `
precision mediump float;
varying float vLuz, vScan;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float r = dot(d, d);
  if (r > 0.25) discard;
  float borde = smoothstep(0.25, 0.0, r);
  vec3 holo = vec3(0.47, 0.90, 0.84);
  vec3 calor = vec3(1.0, 0.42, 0.36);
  vec3 color = mix(holo * vLuz, calor, vScan * 0.85);
  gl_FragColor = vec4(color, borde * (0.25 + 0.55 * vLuz + 0.6 * vScan));
}`

/** La misma cuenta que el sombreador, para saber dónde cae cada señal en la pantalla (de 0 a 1). */
function proyectar(p: Vec3, f: Figura, aspecto: number): { x: number; y: number; frente: boolean } {
  const c = Math.cos(f.giro)
  const s = Math.sin(f.giro)
  let [x, y, z] = [c * p[0] + s * p[2], p[1], -s * p[0] + c * p[2]]
  const ci = Math.cos(f.inclinacion)
  const si = Math.sin(f.inclinacion)
  ;[y, z] = [ci * y - si * z, si * y + ci * z]
  ;[x, y, z] = [x * f.escala, y * f.escala, z * f.escala]
  const w = 3.4 - z
  const nx = (x * 2.2) / aspecto / w + f.x
  const ny = (y * 2.2) / w + f.y
  return { x: (nx + 1) / 2, y: (1 - ny) / 2, frente: z > -0.05 * f.escala }
}

function compilar(gl: WebGLRenderingContext, tipo: number, codigo: string) {
  const s = gl.createShader(tipo)!
  gl.shaderSource(s, codigo)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'sombreador')
  return s
}

async function nube(url: string) {
  const datos = new Int16Array(await (await fetch(url)).arrayBuffer())
  return Float32Array.from(datos, (v) => v / 32767)
}

export type Senal = { id: string; numero: number; etiqueta: string }

type Props = {
  senales: Senal[]
  abierta: string | null
  abrir: (id: string) => void
  alternativa: ReactNode
}

export function Escaner({ senales, abierta, abrir, alternativa }: Props) {
  const lienzo = useRef<HTMLCanvasElement>(null)
  const botones = useRef<Record<string, HTMLButtonElement | null>>({})
  const [sinWebgl, setSinWebgl] = useState(false)

  useEffect(() => {
    const canvas = lienzo.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false })
    if (!gl) {
      setSinWebgl(true)
      return
    }
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cancelado = false
    let marco = 0
    let visible = true
    let puntero = { x: 0, y: 0 }

    const programa = gl.createProgram()!
    gl.attachShader(programa, compilar(gl, gl.VERTEX_SHADER, VERTICES))
    gl.attachShader(programa, compilar(gl, gl.FRAGMENT_SHADER, FRAGMENTOS))
    gl.linkProgram(programa)
    gl.useProgram(programa)
    const u = (n: string) => gl.getUniformLocation(programa, n)
    const aPos = gl.getAttribLocation(programa, 'aPos')
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE)

    const figuras: { buffer: WebGLBuffer; cuenta: number; figura: Figura; cabeza: boolean }[] = []

    const medir = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform1f(u('uPixel'), dpr * Math.max(0.8, Math.min(1.3, width / 520)))
    }

    const dibujar = (t: number) => {
      const aspecto = canvas.width / canvas.height
      const angosto = aspecto < 1.15
      const vaiven = quieto ? 0 : Math.sin(t * 0.00035) * 0.45
      const escaneo = quieto ? 2 : ((t * 0.00042) % 2.6) - 1.3
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(u('uAspecto'), aspecto)
      gl.uniform1f(u('uEscaneo'), escaneo)
      for (const f of figuras) {
        f.figura = f.cabeza
          ? {
              escala: angosto ? 0.82 : 0.9,
              x: angosto ? -0.26 : -0.24,
              y: 0.02,
              giro: 0.6 + vaiven + puntero.x * 0.25,
              inclinacion: puntero.y * 0.12,
            }
          : {
              escala: angosto ? 0.62 : 0.68,
              x: angosto ? 0.6 : 0.56,
              y: -0.06,
              giro: -0.3 - vaiven * 0.6 + puntero.x * 0.2,
              inclinacion: 0.1 + puntero.y * 0.1,
            }
        gl.uniform1f(u('uGiro'), f.figura.giro)
        gl.uniform1f(u('uIncl'), f.figura.inclinacion)
        gl.uniform1f(u('uEscala'), f.figura.escala)
        gl.uniform2f(u('uLugar'), f.figura.x, f.figura.y)
        gl.bindBuffer(gl.ARRAY_BUFFER, f.buffer)
        gl.enableVertexAttribArray(aPos)
        gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0)
        gl.drawArrays(gl.POINTS, 0, f.cuenta)
      }
      // Coloca cada señal donde cae su punto en la pantalla.
      for (const s of senales) {
        const boton = botones.current[s.id]
        const f = figuras.find((x) => x.cabeza === (s.id !== 'muscular'))
        if (!boton || !f) continue
        const p = proyectar(SENALES_3D[s.id as keyof typeof SENALES_3D] as Vec3, f.figura, aspecto)
        boton.style.left = `${(p.x * 100).toFixed(2)}%`
        boton.style.top = `${(p.y * 100).toFixed(2)}%`
        boton.dataset.detras = p.frente ? 'no' : 'si'
      }
    }

    const ciclo = (t: number) => {
      if (cancelado) return
      if (visible) dibujar(t)
      if (!quieto) marco = requestAnimationFrame(ciclo)
    }

    Promise.all([nube(URL_CABEZA), nube(URL_MANO)])
      .then(([cabeza, mano]) => {
        if (cancelado) return
        for (const [datos, esCabeza] of [
          [cabeza, true],
          [mano, false],
        ] as const) {
          const buffer = gl.createBuffer()!
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
          gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW)
          figuras.push({
            buffer,
            cuenta: datos.length / 3,
            cabeza: esCabeza,
            figura: { escala: 1, x: 0, y: 0, giro: 0, inclinacion: 0 },
          })
        }
        medir()
        marco = requestAnimationFrame(ciclo)
      })
      .catch(() => setSinWebgl(true))

    const alCambiarTamano = () => {
      medir()
      if (quieto) dibujar(0)
    }
    const alMoverPuntero = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      puntero = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 }
    }
    const observador = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    observador.observe(canvas)
    window.addEventListener('resize', alCambiarTamano)
    if (!quieto) canvas.parentElement?.addEventListener('pointermove', alMoverPuntero)
    return () => {
      cancelado = true
      cancelAnimationFrame(marco)
      observador.disconnect()
      window.removeEventListener('resize', alCambiarTamano)
      canvas.parentElement?.removeEventListener('pointermove', alMoverPuntero)
    }
  }, [senales])

  if (sinWebgl) return <>{alternativa}</>
  return (
    <div className="escaner">
      <canvas ref={lienzo} aria-hidden="true" />
      <span className="escaner-reticula" aria-hidden="true" />
      {senales.map((s) => (
        <button
          key={s.id}
          ref={(b) => {
            botones.current[s.id] = b
          }}
          type="button"
          className={abierta === s.id ? 'senal abierta' : 'senal'}
          aria-label={`${s.numero}. ${s.etiqueta}`}
          aria-controls={`tec-${s.id}`}
          aria-expanded={abierta === s.id}
          onClick={() => abrir(s.id)}
        >
          {s.numero}
        </button>
      ))}
    </div>
  )
}
