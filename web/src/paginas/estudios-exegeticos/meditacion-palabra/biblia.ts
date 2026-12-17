/*
 * La Biblia en línea de la herramienta: Reina-Valera 1909 de dominio público, en archivos JSON estáticos
 * del proyecto wldeh/bible-api (sin claves ni servidor propio). Alias, temas y versículos al azar son los
 * mismos de la página vieja.
 */

/** jsDelivr primero; si falla (le pasa con libros poco consultados), el mismo archivo desde GitHub. */
export const FUENTES = [
  'https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/es-rv09/books',
  'https://raw.githubusercontent.com/wldeh/bible-api/main/bibles/es-rv09/books',
]

/** Los 66 libros en orden, con su nombre y el nombre de archivo que usa la fuente. */
export const LIBROS: { nombre: string; slug: string }[] = [
  { nombre: 'Génesis', slug: 'génesis' },
  { nombre: 'Éxodo', slug: 'éxodo' },
  { nombre: 'Levítico', slug: 'levítico' },
  { nombre: 'Números', slug: 'números' },
  { nombre: 'Deuteronomio', slug: 'deuteronomio' },
  { nombre: 'Josué', slug: 'josué' },
  { nombre: 'Jueces', slug: 'jueces' },
  { nombre: 'Rut', slug: 'rut' },
  { nombre: '1 Samuel', slug: '1samuel' },
  { nombre: '2 Samuel', slug: '2samuel' },
  { nombre: '1 Reyes', slug: '1reyes' },
  { nombre: '2 Reyes', slug: '2reyes' },
  { nombre: '1 Crónicas', slug: '1crónicas' },
  { nombre: '2 Crónicas', slug: '2crónicas' },
  { nombre: 'Esdras', slug: 'esdras' },
  { nombre: 'Nehemías', slug: 'nehemías' },
  { nombre: 'Ester', slug: 'ester' },
  { nombre: 'Job', slug: 'job' },
  { nombre: 'Salmos', slug: 'salmos' },
  { nombre: 'Proverbios', slug: 'proverbios' },
  { nombre: 'Eclesiastés', slug: 'eclesiastés' },
  { nombre: 'Cantares', slug: 'cantares' },
  { nombre: 'Isaías', slug: 'isaías' },
  { nombre: 'Jeremías', slug: 'jeremías' },
  { nombre: 'Lamentaciones', slug: 'lamentaciones' },
  { nombre: 'Ezequiel', slug: 'ezequiel' },
  { nombre: 'Daniel', slug: 'daniel' },
  { nombre: 'Oseas', slug: 'oseas' },
  { nombre: 'Joel', slug: 'joel' },
  { nombre: 'Amós', slug: 'amós' },
  { nombre: 'Abdías', slug: 'abdías' },
  { nombre: 'Jonás', slug: 'jonás' },
  { nombre: 'Miqueas', slug: 'miqueas' },
  { nombre: 'Nahúm', slug: 'nahúm' },
  { nombre: 'Habacuc', slug: 'habacuc' },
  { nombre: 'Sofonías', slug: 'sofonías' },
  { nombre: 'Hageo', slug: 'hageo' },
  { nombre: 'Zacarías', slug: 'zacarías' },
  { nombre: 'Malaquías', slug: 'malaquías' },
  { nombre: 'Mateo', slug: 'sanmateo' },
  { nombre: 'Marcos', slug: 'sanmarcos' },
  { nombre: 'Lucas', slug: 'sanlucas' },
  { nombre: 'Juan', slug: 'sanjuan' },
  { nombre: 'Hechos', slug: 'hechos' },
  { nombre: 'Romanos', slug: 'romanos' },
  { nombre: '1 Corintios', slug: '1corintios' },
  { nombre: '2 Corintios', slug: '2corintios' },
  { nombre: 'Gálatas', slug: 'gálatas' },
  { nombre: 'Efesios', slug: 'efesios' },
  { nombre: 'Filipenses', slug: 'filipenses' },
  { nombre: 'Colosenses', slug: 'colosenses' },
  { nombre: '1 Tesalonicenses', slug: '1tesalonicenses' },
  { nombre: '2 Tesalonicenses', slug: '2tesalonicenses' },
  { nombre: '1 Timoteo', slug: '1timoteo' },
  { nombre: '2 Timoteo', slug: '2timoteo' },
  { nombre: 'Tito', slug: 'tito' },
  { nombre: 'Filemón', slug: 'filemón' },
  { nombre: 'Hebreos', slug: 'hebreos' },
  { nombre: 'Santiago', slug: 'santiago' },
  { nombre: '1 Pedro', slug: '1pedro' },
  { nombre: '2 Pedro', slug: '2pedro' },
  { nombre: '1 Juan', slug: '1juan' },
  { nombre: '2 Juan', slug: '2juan' },
  { nombre: '3 Juan', slug: '3juan' },
  { nombre: 'Judas', slug: 'judas' },
  { nombre: 'Apocalipsis', slug: 'apocalipsis' },
]

/** Abreviaturas y nombres que acepta el buscador (los de la página vieja). */
const ALIAS: Record<string, string> = {
  '1corintios': '1corintios',
  '1cor': '1corintios',
  '1co': '1corintios',
  '2corintios': '2corintios',
  '2cor': '2corintios',
  '2co': '2corintios',
  '1cronicas': '1crónicas',
  '1cr': '1crónicas',
  '1cro': '1crónicas',
  '2cronicas': '2crónicas',
  '2cr': '2crónicas',
  '2cro': '2crónicas',
  '1juan': '1juan',
  '1jn': '1juan',
  '2juan': '2juan',
  '2jn': '2juan',
  '3juan': '3juan',
  '3jn': '3juan',
  '1pedro': '1pedro',
  '1pe': '1pedro',
  '1p': '1pedro',
  '2pedro': '2pedro',
  '2pe': '2pedro',
  '2p': '2pedro',
  '1reyes': '1reyes',
  '1re': '1reyes',
  '1r': '1reyes',
  '2reyes': '2reyes',
  '2re': '2reyes',
  '2r': '2reyes',
  '1samuel': '1samuel',
  '1sa': '1samuel',
  '1s': '1samuel',
  '2samuel': '2samuel',
  '2sa': '2samuel',
  '2s': '2samuel',
  '1tesalonicenses': '1tesalonicenses',
  '1tes': '1tesalonicenses',
  '1ts': '1tesalonicenses',
  '2tesalonicenses': '2tesalonicenses',
  '2tes': '2tesalonicenses',
  '2ts': '2tesalonicenses',
  '1timoteo': '1timoteo',
  '1tim': '1timoteo',
  '1ti': '1timoteo',
  '2timoteo': '2timoteo',
  '2tim': '2timoteo',
  '2ti': '2timoteo',
  abdias: 'abdías',
  amos: 'amós',
  apocalipsis: 'apocalipsis',
  ap: 'apocalipsis',
  cantares: 'cantares',
  cantardeloscantares: 'cantares',
  colosenses: 'colosenses',
  col: 'colosenses',
  daniel: 'daniel',
  dn: 'daniel',
  deuteronomio: 'deuteronomio',
  dt: 'deuteronomio',
  eclesiastes: 'eclesiastés',
  ec: 'eclesiastés',
  efesios: 'efesios',
  ef: 'efesios',
  esdras: 'esdras',
  esd: 'esdras',
  ester: 'ester',
  est: 'ester',
  ezequiel: 'ezequiel',
  ez: 'ezequiel',
  filemon: 'filemón',
  flm: 'filemón',
  filipenses: 'filipenses',
  fil: 'filipenses',
  galatas: 'gálatas',
  ga: 'gálatas',
  genesis: 'génesis',
  gn: 'génesis',
  gen: 'génesis',
  habacuc: 'habacuc',
  hab: 'habacuc',
  hageo: 'hageo',
  hag: 'hageo',
  hebreos: 'hebreos',
  heb: 'hebreos',
  he: 'hebreos',
  hechos: 'hechos',
  hch: 'hechos',
  isaias: 'isaías',
  is: 'isaías',
  jeremias: 'jeremías',
  jer: 'jeremías',
  job: 'job',
  joel: 'joel',
  jl: 'joel',
  jonas: 'jonás',
  jon: 'jonás',
  josue: 'josué',
  jos: 'josué',
  judas: 'judas',
  jud: 'judas',
  jueces: 'jueces',
  jue: 'jueces',
  lamentaciones: 'lamentaciones',
  lam: 'lamentaciones',
  levitico: 'levítico',
  lv: 'levítico',
  lev: 'levítico',
  malaquias: 'malaquías',
  mal: 'malaquías',
  miqueas: 'miqueas',
  miq: 'miqueas',
  nahum: 'nahúm',
  nah: 'nahúm',
  nehemias: 'nehemías',
  neh: 'nehemías',
  numeros: 'números',
  nm: 'números',
  num: 'números',
  oseas: 'oseas',
  os: 'oseas',
  proverbios: 'proverbios',
  pr: 'proverbios',
  prov: 'proverbios',
  romanos: 'romanos',
  ro: 'romanos',
  rom: 'romanos',
  rut: 'rut',
  salmos: 'salmos',
  salmo: 'salmos',
  sal: 'salmos',
  ps: 'salmos',
  juan: 'sanjuan',
  jn: 'sanjuan',
  lucas: 'sanlucas',
  lc: 'sanlucas',
  marcos: 'sanmarcos',
  mr: 'sanmarcos',
  mc: 'sanmarcos',
  mateo: 'sanmateo',
  mt: 'sanmateo',
  santiago: 'santiago',
  stg: 'santiago',
  sofonias: 'sofonías',
  sof: 'sofonías',
  tito: 'tito',
  tit: 'tito',
  zacarias: 'zacarías',
  zac: 'zacarías',
  exodo: 'éxodo',
  ex: 'éxodo',
  exo: 'éxodo',
}

export const TEMAS: Record<string, string[]> = {
  amor: ['1juan 4:8', '1corintios 13:4', 'sanjuan 3:16', 'romanos 5:8'],
  esperanza: ['romanos 15:13', 'jeremías 29:11', 'salmos 42:5', 'hebreos 6:19'],
  fe: ['hebreos 11:1', 'romanos 10:17', 'efesios 2:8', 'habacuc 2:4'],
  paz: ['sanjuan 14:27', 'filipenses 4:7', 'isaías 26:3', 'romanos 14:17'],
  gozo: ['nehemías 8:10', 'salmos 16:11', 'sanjuan 15:11', 'gálatas 5:22'],
  sabiduria: ['proverbios 9:10', 'santiago 1:5', 'proverbios 3:5', '1corintios 1:30'],
  perdon: ['efesios 4:32', 'colosenses 3:13', '1juan 1:9', 'sanmateo 6:14'],
  fortaleza: ['isaías 40:31', 'filipenses 4:13', '2corintios 12:9', 'salmos 46:1'],
  oracion: ['1tesalonicenses 5:17', 'filipenses 4:6', 'sanmateo 6:9', 'sanjuan 14:13'],
  salvacion: ['romanos 10:9', 'efesios 2:8', 'sanjuan 3:16', 'hechos 4:12'],
}

export const AL_AZAR = [
  'sanjuan 3:16',
  'salmos 23:1',
  'romanos 8:28',
  'filipenses 4:13',
  'proverbios 3:5',
  'isaías 40:31',
  '1corintios 13:4',
  'sanmateo 6:33',
  'jeremías 29:11',
  'efesios 2:8',
  'salmos 46:1',
  'sanjuan 14:6',
  'romanos 12:2',
  'gálatas 2:20',
  'hebreos 11:1',
  'santiago 1:5',
  'apocalipsis 21:4',
  'salmos 119:105',
  'sanmateo 11:28',
  'sanjuan 1:1',
]

/** Minúsculas, sin tildes, sin espacios ni puntos: «1 Cor.» y «1cor» dan lo mismo. */
export function normalizar(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s.]/g, '')
}

const POR_CLAVE = new Map<string, string>()
for (const l of LIBROS) {
  POR_CLAVE.set(normalizar(l.nombre), l.slug)
  POR_CLAVE.set(normalizar(l.slug), l.slug)
}
for (const [k, v] of Object.entries(ALIAS)) POR_CLAVE.set(k, v)

export function libroDe(entrada: string): { nombre: string; slug: string } | null {
  const slug = POR_CLAVE.get(normalizar(entrada))
  return slug ? LIBROS.find((l) => l.slug === slug)! : null
}

export function nombreDe(slug: string): string {
  return LIBROS.find((l) => l.slug === slug)?.nombre ?? slug
}

/**
 * Quita las notas de referencia cruzada que la fuente trae pegadas al texto. Cada nota empieza con el
 * capítulo y versículo del propio versículo, sigue con referencias («Ro. 5.8.», «1 Jn. 4.9.», «cp. 1.18.»,
 * «Job 39.3.», «y 66.22.») y termina donde vuelve el texto: «de tal manera 3.16 Ro. 5.8. 1 Jn. 4.9.amó Dios».
 * A veces la nota es solo el número («toda 13.2la fe»).
 */
const REFERENCIA =
  '(?:\\d+(?:\\.\\d+)?(?:[,\\-]\\d+)*\\.?|[1-3]?[A-ZÁÉÍÓÚ][a-záéíóú]{0,3}\\.|[A-ZÁÉÍÓÚ][a-záéíóú]{1,3}(?=\\s\\d)|cp\\.|vers?\\.|y(?=\\s\\d))'

export function limpiar(texto: string, capitulo: number | string, versiculo: number | string): string {
  const nota = new RegExp(`${capitulo}\\.${versiculo}(?:\\s+${REFERENCIA})*`, 'g')
  return texto
    .replace(nota, '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,;:.?!])/g, '$1')
    .trim()
}

export interface Referencia {
  slug: string
  capitulo: number
  desde: number | null
  hasta: number | null
}

/** «sanjuan 3:16» (formato de las listas de temas y al azar). */
export function leerLista(ref: string): Referencia {
  const [slug, cv] = ref.split(' ')
  const [c, v] = cv.split(':').map(Number)
  return { slug, capitulo: c, desde: v, hasta: v }
}

/** «16» o «16-18»; vacío es el capítulo entero. null si no tiene esa forma. */
export function leerVersiculos(v: string): { desde: number | null; hasta: number | null } | null {
  const t = v.trim()
  if (!t) return { desde: null, hasta: null }
  const m = t.match(/^(\d+)(?:\s*-\s*(\d+))?$/)
  if (!m) return null
  const desde = Number(m[1])
  const hasta = m[2] ? Number(m[2]) : desde
  return hasta < desde ? null : { desde, hasta }
}

export function cita(r: Referencia): string {
  const base = `${nombreDe(r.slug)} ${r.capitulo}`
  if (r.desde === null) return base
  return r.hasta && r.hasta !== r.desde ? `${base}:${r.desde}-${r.hasta}` : `${base}:${r.desde}`
}

export function alAzar<T>(lista: T[], azar = Math.random): T {
  return lista[Math.floor(azar() * lista.length)]
}

export interface Versiculo {
  n: number
  texto: string
}

async function pedir(ruta: string): Promise<unknown> {
  let ultimo: unknown
  for (const base of FUENTES) {
    try {
      const r = await fetch(`${base}/${ruta}`)
      if (r.ok) return await r.json()
      if (r.status === 404) return null
      ultimo = new Error(String(r.status))
    } catch (e) {
      ultimo = e
    }
  }
  throw ultimo
}

/** Trae los versículos pedidos (o el capítulo entero) ya limpios. Lanza un Error con el mensaje para mostrar. */
export async function traer(
  r: Referencia,
  mensajes: { noVersiculo: string; noCapitulo: string },
): Promise<Versiculo[]> {
  const libro = encodeURIComponent(r.slug)
  if (r.desde === null) {
    const d = (await pedir(`${libro}/chapters/${r.capitulo}.json`).catch(() => null)) as {
      data?: { verse: string; text: string }[]
    } | null
    if (!d?.data?.length) throw new Error(mensajes.noCapitulo)
    return d.data.map((v) => ({ n: Number(v.verse), texto: limpiar(v.text, r.capitulo, v.verse) }))
  }
  const numeros: number[] = []
  for (let v = r.desde; v <= (r.hasta ?? r.desde); v++) numeros.push(v)
  return Promise.all(
    numeros.map(async (n) => {
      const d = (await pedir(`${libro}/chapters/${r.capitulo}/verses/${n}.json`).catch(() => null)) as {
        text?: string
      } | null
      if (!d?.text) throw new Error(mensajes.noVersiculo)
      return { n, texto: limpiar(d.text, r.capitulo, n) }
    }),
  )
}
