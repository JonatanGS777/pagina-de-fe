/**
 * Lee, sin escribir nada, lo que el lector ya marcó en cada plan (lo guardan las páginas de los planes en su
 * navegador). Solo cuenta; los detalles siguen en cada plan.
 */
export interface Lector {
  getItem(clave: string): string | null
}

export interface Avance {
  hechos: number
  total: number
  unidad: string
  inicio: string | null
}

function json(a: Lector, clave: string): unknown {
  try {
    return JSON.parse(a.getItem(clave) ?? 'null')
  } catch {
    return null
  }
}

const fecha = (a: Lector, clave: string) => {
  const x = a.getItem(clave)
  return x && /^\d{4}-\d{2}-\d{2}$/.test(x) ? x : null
}

const cuantos = (x: unknown, valido: (v: unknown) => boolean, total: number) =>
  Math.min(Array.isArray(x) ? new Set(x.filter(valido)).size : 0, total)

const esDia = (total: number) => (v: unknown) => Number.isInteger(v) && (v as number) >= 1 && (v as number) <= total
const esTexto = (v: unknown) => typeof v === 'string' && v.length > 0

/** Avance por plan; null si el lector no ha empezado ese plan. */
export function leerAvances(a: Lector): Record<string, Avance | null> {
  const acelerado = json(a, 'bibliaAceleradaProgreso') as { completedDays?: unknown } | null
  const lista: Record<string, Avance> = {
    'plan-acelerado': {
      hechos: cuantos(acelerado?.completedDays, esDia(90), 90),
      total: 90,
      unidad: 'días',
      inicio: fecha(a, 'bibliaAceleradaInicio'),
    },
    'plan-cronologico': {
      hechos: cuantos(json(a, 'planCronologicoLeidas'), esTexto, 112),
      total: 112,
      unidad: 'lecturas',
      inicio: fecha(a, 'planCronologicoInicio'),
    },
    'plan-devocional': {
      hechos: cuantos(json(a, 'planDevocionalHechos'), esTexto, 48),
      total: 48,
      unidad: 'días',
      inicio: fecha(a, 'planDevocionalInicio'),
    },
    'plan-tematico': {
      hechos: cuantos(json(a, 'planTematicoLeidas'), esTexto, 42),
      total: 42,
      unidad: 'lecturas',
      inicio: null,
    },
  }
  return Object.fromEntries(Object.entries(lista).map(([id, x]) => [id, x.hechos > 0 || x.inicio ? x : null]))
}
