// Las ocho enseñanzas erróneas de la página y las cuatro etapas de la advertencia bíblica.

export interface Doctrina {
  id: string
  nombre: string
  descripcion: string
  citas: string[]
}

export const DOCTRINAS: Doctrina[] = [
  {
    id: 'libertinaje',
    nombre: 'Libertinaje moral',
    descripcion: 'Convertir la gracia de Dios en licencia para pecar, negando la necesidad de santidad y obediencia.',
    citas: ['Judas 1:4', '2 Pedro 2:19', 'Romanos 6:1-2', 'Gálatas 5:13'],
  },
  {
    id: 'senorio',
    nombre: 'Negación del señorío',
    descripcion: 'Rechazar la autoridad suprema y deidad de Jesucristo, minimizando su papel como Señor y Salvador.',
    citas: ['Judas 1:4', '2 Pedro 2:1', '1 Juan 2:22-23', '2 Juan 1:7'],
  },
  {
    id: 'juicio',
    nombre: 'Negación del juicio',
    descripcion: 'Rechazar la realidad del juicio final y las consecuencias eternas del pecado.',
    citas: ['2 Pedro 3:3-4', 'Judas 1:5-7', 'Hebreos 9:27', 'Apocalipsis 20:11-15'],
  },
  {
    id: 'mercantilismo',
    nombre: 'Mercantilismo espiritual',
    descripcion: 'Usar la religión para ganancia personal y explotación financiera de los creyentes.',
    citas: ['2 Pedro 2:3', '1 Timoteo 6:5', 'Tito 1:11', 'Miqueas 3:11'],
  },
  {
    id: 'revelaciones',
    nombre: 'Revelaciones falsas',
    descripcion: 'Reclamar revelaciones especiales y visiones que van más allá o contradicen la Escritura.',
    citas: ['Judas 1:8', 'Colosenses 2:18', 'Jeremías 23:16', 'Apocalipsis 22:18-19'],
  },
  {
    id: 'division',
    nombre: 'División sectaria',
    descripcion: 'Causar divisiones en el cuerpo de Cristo por intereses personales y doctrinas particulares.',
    citas: ['Judas 1:19', 'Romanos 16:17', '1 Corintios 1:10', 'Tito 3:10'],
  },
  {
    id: 'gnosticismo',
    nombre: 'Gnosticismo',
    descripcion: 'Conocimiento secreto superior que niega la encarnación real de Cristo y la salvación por gracia.',
    citas: ['1 Juan 4:1-3', '2 Juan 1:7', 'Colosenses 2:8', '1 Timoteo 6:20'],
  },
  {
    id: 'liderazgo',
    nombre: 'Liderazgo corrupto',
    descripcion: 'Líderes que abusan de su autoridad espiritual para beneficio personal y control.',
    citas: ['Judas 1:11', '2 Pedro 2:10', '3 Juan 1:9-10', 'Ezequiel 34:1-6'],
  },
]

/** El libro de una cita: «1 Juan 2:22-23» da «1 Juan». */
export function libroDe(cita: string): string {
  return cita.replace(/\s+\d+(:[\d\-, ]+)?$/, '').trim()
}

/** Libros citados, del que más doctrinas denuncia al que menos (empates en orden alfabético). */
export function librosCitados(doctrinas: Doctrina[] = DOCTRINAS): { libro: string; cuantas: number }[] {
  const cuenta = new Map<string, number>()
  for (const d of doctrinas) {
    for (const libro of new Set(d.citas.map(libroDe))) cuenta.set(libro, (cuenta.get(libro) ?? 0) + 1)
  }
  return [...cuenta]
    .map(([libro, cuantas]) => ({ libro, cuantas }))
    .sort((a, b) => b.cuantas - a.cuantas || a.libro.localeCompare(b.libro, 'es'))
}

export interface Epoca {
  numero: string
  periodo: string
  titulo: string
  pasajes: { cita: string; texto: string }[]
}

export const EPOCAS: Epoca[] = [
  {
    numero: 'I',
    periodo: 'Antiguo Testamento',
    titulo: 'Fundamentos',
    pasajes: [
      { cita: 'Deuteronomio 13:1-5', texto: 'Advertencia contra falsos profetas que realizan señales' },
      { cita: 'Jeremías 23:16-32', texto: 'Denuncia de profetas que profetizan vanidad y engaño' },
      { cita: 'Ezequiel 13:1-23', texto: 'Contra profetas que profetizan de su propio corazón' },
    ],
  },
  {
    numero: 'II',
    periodo: 'Ministerio de Cristo',
    titulo: 'Advertencias directas',
    pasajes: [
      { cita: 'Mateo 7:15-20', texto: '«Guardaos de los falsos profetas... por sus frutos los conoceréis»' },
      { cita: 'Mateo 24:11, 24', texto: 'Profecía sobre falsos profetas en los últimos tiempos' },
      { cita: 'Juan 10:1-16', texto: 'Parábola del buen pastor frente a ladrones y salteadores' },
    ],
  },
  {
    numero: 'III',
    periodo: 'Cartas apostólicas',
    titulo: 'Combate activo',
    pasajes: [
      { cita: 'Gálatas 1:6-9', texto: 'Anatema a quien predique otro evangelio' },
      { cita: '2 Corintios 11:13-15', texto: 'Falsos apóstoles que se disfrazan como ministros de justicia' },
      { cita: '1 Timoteo 4:1-5', texto: 'Doctrinas de demonios en los últimos tiempos' },
    ],
  },
  {
    numero: 'IV',
    periodo: 'Judas y 2 Pedro',
    titulo: 'Enfoque específico',
    pasajes: [
      { cita: 'Judas 1:3-4', texto: 'Contender por la fe contra hombres infiltrados' },
      { cita: '2 Pedro 2:1-22', texto: 'Descripción detallada de falsos maestros' },
      { cita: '2 Pedro 3:3-7', texto: 'Burladores de los últimos días' },
    ],
  },
]
