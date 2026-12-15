// Datos del atlas: regiones, gobernantes y momentos de la regla del tiempo.

export type IdRegion = 'galilea' | 'samaria' | 'judea' | 'perea' | 'decapolis' | 'iturea'

export interface Region {
  id: IdRegion
  nombre: string
  descripcion: string
  /** Polígono en el mapa (viewBox 0 0 400 560). */
  forma: string
  /** Dónde va el nombre en el mapa. */
  etiqueta: [number, number]
}

export const REGIONES: Region[] = [
  {
    id: 'galilea',
    nombre: 'Galilea',
    descripcion:
      'Región norte donde Jesús creció y desarrolló gran parte de su ministerio. Incluía Nazaret, Capernaúm y el Mar de Galilea (Tiberíades).',
    forma: 'M122,64 L246,58 L247,122 L243,188 L178,196 L136,190 L116,150 Z',
    etiqueta: [168, 108],
  },
  {
    id: 'samaria',
    nombre: 'Samaria',
    descripcion:
      'Región central habitada por samaritanos, grupo étnico-religioso con tensiones históricas con los judíos. Lugar del encuentro de Jesús con la mujer samaritana.',
    forma: 'M104,196 L136,190 L178,196 L243,188 L250,236 L256,298 L176,304 L112,308 L98,250 Z',
    etiqueta: [178, 252],
  },
  {
    id: 'judea',
    nombre: 'Judea',
    descripcion:
      'Región sur de Palestina, centro político y religioso. Incluía Jerusalén con el templo, Belén (lugar de nacimiento de Jesús) y el desierto de Judea.',
    forma: 'M112,308 L176,304 L256,298 L254,392 L252,500 L186,526 L118,520 L86,436 L94,360 Z',
    etiqueta: [150, 470],
  },
  {
    id: 'perea',
    nombre: 'Perea',
    descripcion:
      'Territorio al este del Jordán, bajo el dominio de Herodes Antipas. Región donde Juan el Bautista desarrolló su ministerio.',
    forma: 'M266,250 L332,244 L338,350 L330,452 L288,456 L276,396 L264,300 Z',
    etiqueta: [302, 352],
  },
  {
    id: 'decapolis',
    nombre: 'Decápolis',
    descripcion:
      'Liga de diez ciudades helenísticas al este y sureste del Mar de Galilea. Representaba la cultura grecorromana en contraste con la tradición judía.',
    forma: 'M268,126 L372,118 L386,184 L380,244 L332,244 L266,250 L262,186 Z',
    etiqueta: [326, 188],
  },
  {
    id: 'iturea',
    nombre: 'Iturea y Traconítida',
    descripcion:
      'Territorios del norte bajo el dominio de Felipe el Tetrarca. Regiones menos influenciadas por la cultura judía tradicional.',
    forma: 'M250,24 L392,14 L382,80 L372,118 L268,126 L254,74 Z',
    etiqueta: [322, 68],
  },
]

export type IdGobierno =
  | 'roma'
  | 'herodes'
  | 'arquelao'
  | 'antipas'
  | 'felipe'
  | 'prefectos'
  | 'pilato'
  | 'ciudades'
  | 'itureos'

export interface Gobierno {
  nombre: string
  titulo: string
  color: string
}

export const GOBIERNOS: Record<IdGobierno, Gobierno> = {
  roma: { nombre: 'Hircano II', titulo: 'sumo sacerdote bajo Roma', color: '#5f6e6f' },
  herodes: { nombre: 'Herodes el Grande', titulo: 'rey de Judea', color: '#a3492e' },
  arquelao: { nombre: 'Arquelao', titulo: 'etnarca', color: '#c27a3a' },
  antipas: { nombre: 'Herodes Antipas', titulo: 'tetrarca', color: '#6b7a36' },
  felipe: { nombre: 'Felipe', titulo: 'tetrarca', color: '#3e6a70' },
  prefectos: { nombre: 'Prefectos romanos', titulo: 'gobierno directo de Roma', color: '#6a3f63' },
  pilato: { nombre: 'Poncio Pilato', titulo: 'prefecto romano', color: '#6a3f63' },
  ciudades: { nombre: 'Ciudades libres', titulo: 'bajo la provincia de Siria', color: '#9c7a3f' },
  itureos: { nombre: 'Reino de los itureos', titulo: 'príncipes locales', color: '#7d6b55' },
}

export interface Momento {
  /** Año para ordenar y ubicar en la regla: negativo es antes de Cristo. */
  anio: number
  etiqueta: string
  titulo: string
  texto: string
  /** Fuente: autor u obra; la obra va en cursiva. */
  fuente: { autor: string; obra?: string; cita?: string }
  gobierno: Record<IdRegion, IdGobierno>
}

const HERODES_TODO: Record<IdRegion, IdGobierno> = {
  galilea: 'herodes',
  samaria: 'herodes',
  judea: 'herodes',
  perea: 'herodes',
  decapolis: 'ciudades',
  iturea: 'herodes',
}

export const MOMENTOS: Momento[] = [
  {
    anio: -63,
    etiqueta: '63 a. C.',
    titulo: 'Conquista romana de Jerusalén',
    texto:
      'Pompeyo el Grande conquista Jerusalén, estableciendo el dominio romano sobre Palestina. Este evento marca el fin de la independencia judía y el comienzo de la ocupación romana que duraría durante la vida de Jesús.',
    fuente: { autor: 'Josefo', obra: 'Antigüedades judías', cita: 'XIV, 4.4' },
    gobierno: {
      galilea: 'roma',
      samaria: 'roma',
      judea: 'roma',
      perea: 'roma',
      decapolis: 'ciudades',
      iturea: 'itureos',
    },
  },
  {
    anio: -37,
    etiqueta: '37 a. C.',
    titulo: 'Herodes el Grande, rey de Judea',
    texto:
      'Herodes el Grande es nombrado rey de Judea por el Senado romano. Su reinado, caracterizado por grandes proyectos de construcción, entre ellos la renovación del templo, establece el marco político en el que nacería Jesús.',
    fuente: { autor: 'William Barclay', obra: 'Jesús tal como lo vieron sus contemporáneos' },
    gobierno: { ...HERODES_TODO, iturea: 'itureos' },
  },
  {
    anio: -20,
    etiqueta: '20–19 a. C.',
    titulo: 'Reconstrucción del templo',
    texto:
      'Herodes inicia la reconstrucción del segundo templo, convirtiéndolo en una de las maravillas arquitectónicas del mundo antiguo. Este templo sería el centro de la vida religiosa durante el ministerio de Jesús.',
    fuente: { autor: 'Madiel Nálvaez', obra: 'Jesús en el siglo XXI' },
    gobierno: HERODES_TODO,
  },
  {
    anio: -6,
    etiqueta: '6–4 a. C.',
    titulo: 'Nacimiento de Jesús',
    texto:
      'Durante los últimos años del reinado de Herodes el Grande, nace Jesús de Nazaret en Belén. El contexto político, religioso y social de esta época influirá profundamente en su ministerio terrenal.',
    fuente: { autor: 'Mateo 2:1; Lucas 2:1-7' },
    gobierno: HERODES_TODO,
  },
  {
    anio: -4,
    etiqueta: '4 a. C.',
    titulo: 'Muerte de Herodes y división del reino',
    texto:
      'La muerte de Herodes el Grande resulta en la división de su reino entre sus hijos: Arquelao, Herodes Antipas y Felipe. Esta fragmentación política caracterizará la Palestina del tiempo de Jesús.',
    fuente: { autor: 'Josefo', obra: 'La guerra de los judíos', cita: 'I, 33.8' },
    gobierno: {
      galilea: 'antipas',
      samaria: 'arquelao',
      judea: 'arquelao',
      perea: 'antipas',
      decapolis: 'ciudades',
      iturea: 'felipe',
    },
  },
  {
    anio: 6,
    etiqueta: '6 d. C.',
    titulo: 'Judea se convierte en provincia romana',
    texto:
      'Arquelao es depuesto y Judea pasa a ser administrada directamente por prefectos romanos. Esto intensifica las tensiones políticas y religiosas que caracterizarían el ministerio de Jesús.',
    fuente: { autor: 'N. T. Wright', obra: 'Christian Origins and the Question of God' },
    gobierno: {
      galilea: 'antipas',
      samaria: 'prefectos',
      judea: 'prefectos',
      perea: 'antipas',
      decapolis: 'ciudades',
      iturea: 'felipe',
    },
  },
  {
    anio: 28,
    etiqueta: 'c. 28 d. C.',
    titulo: 'Comienza el ministerio',
    texto:
      'En el año quince del emperador Tiberio, siendo Poncio Pilato gobernador de Judea, Herodes tetrarca de Galilea y su hermano Felipe tetrarca de Iturea y Traconítide, vino la palabra de Dios a Juan en el desierto, y poco después comenzó el ministerio público de Jesús.',
    fuente: { autor: 'Lucas 3:1-3' },
    gobierno: {
      galilea: 'antipas',
      samaria: 'pilato',
      judea: 'pilato',
      perea: 'antipas',
      decapolis: 'ciudades',
      iturea: 'felipe',
    },
  },
]

export interface Ciudad {
  nombre: string
  x: number
  y: number
  /** Lado del punto donde va el nombre. */
  lado: 'izq' | 'der'
}

// Solo las ciudades que nombra la página.
export const CIUDADES: Ciudad[] = [
  { nombre: 'Nazaret', x: 194, y: 178, lado: 'izq' },
  { nombre: 'Séforis', x: 184, y: 146, lado: 'izq' },
  { nombre: 'Capernaúm', x: 244, y: 124, lado: 'izq' },
  { nombre: 'Tiberíades', x: 242, y: 158, lado: 'izq' },
  { nombre: 'Jerusalén', x: 206, y: 414, lado: 'izq' },
  { nombre: 'Belén', x: 204, y: 440, lado: 'izq' },
]

/** Quién gobierna cada región en un momento, agrupado por gobernante. */
export function gobernantesDe(momento: Momento) {
  const grupos = new Map<IdGobierno, IdRegion[]>()
  for (const region of REGIONES) {
    const id = momento.gobierno[region.id]
    grupos.set(id, [...(grupos.get(id) ?? []), region.id])
  }
  return [...grupos].map(([id, regiones]) => ({
    id,
    ...GOBIERNOS[id],
    regiones: regiones.map((r) => REGIONES.find((x) => x.id === r)!.nombre),
  }))
}
