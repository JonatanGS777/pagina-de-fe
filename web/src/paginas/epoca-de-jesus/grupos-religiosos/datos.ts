// Los seis grupos religiosos, con los datos del cuadro comparativo de la página.

export type IdGrupo = 'fariseos' | 'saduceos' | 'esenios' | 'zelotes' | 'herodianos' | 'samaritanos'

export interface Grupo {
  id: IdGrupo
  nombre: string
  corto: string
  hebreo: string
  significado: string
  /** Cada dato del cuadro tiene dos líneas: lo principal y un matiz. */
  teologia: [string, string]
  roma: [string, string]
  social: [string, string]
  practica: [string, string]
  /** Lugar en el eje de la relación con Roma: 0 colaborar, 1 resistir. */
  eje: number
  /** Fila en el mapa, para que dos grupos en el mismo punto no se tapen. */
  fila: 0 | 1
}

export const GRUPOS: Grupo[] = [
  {
    id: 'fariseos',
    nombre: "Los fariseos",
    corto: "Fariseos",
    hebreo: "פרושים",
    significado: "«Los separados»",
    teologia: ["Torá escrita + tradición oral", "Resurrección, ángeles"],
    roma: ["Resistencia pasiva", "Autonomía bajo ocupación"],
    social: ["Clase media urbana", "Comerciantes, artesanos"],
    practica: ["Pureza ritual estricta", "Sinagoga como centro"],
    eje: 0.66,
    fila: 1,
  },
  {
    id: 'saduceos',
    nombre: "Los saduceos",
    corto: "Saduceos",
    hebreo: "צדוקים",
    significado: "«Los justos»",
    teologia: ["Solo la Torá escrita", "Sin resurrección ni ángeles"],
    roma: ["Colaboración activa", "Pragmatismo político"],
    social: ["Aristocracia sacerdotal", "Élite terrateniente"],
    practica: ["Culto del templo", "Sacrificios centrales"],
    eje: 0.22,
    fila: 1,
  },
  {
    id: 'esenios',
    nombre: "Los esenios",
    corto: "Esenios",
    hebreo: "אסנים",
    significado: "«Los piadosos»",
    teologia: ["Literatura apocalíptica", "Dualismo cósmico"],
    roma: ["Separación total", "Aislamiento social"],
    social: ["Comunidades ascéticas", "Intelectuales religiosos"],
    practica: ["Purificaciones frecuentes", "Vida comunitaria"],
    eje: 0.66,
    fila: 0,
  },
  {
    id: 'zelotes',
    nombre: "Los zelotes",
    corto: "Zelotes",
    hebreo: "קנאים",
    significado: "«Los celosos»",
    teologia: ["Torá + nacionalismo", "Mesianismo político"],
    roma: ["Resistencia armada", "Guerra santa"],
    social: ["Campesinos galileos", "Sectores marginales"],
    practica: ["Observancia tradicional", "Activismo religioso"],
    eje: 0.96,
    fila: 1,
  },
  {
    id: 'herodianos',
    nombre: "Los herodianos",
    corto: "Herodianos",
    hebreo: "הורדוסים",
    significado: "«Partidarios de Herodes»",
    teologia: ["Sincretismo pragmático", "Helenización moderada"],
    roma: ["Apoyo incondicional", "Beneficiarios del sistema"],
    social: ["Nueva élite urbana", "Funcionarios palaciegos"],
    practica: ["Adaptación cultural", "Flexibilidad ritual"],
    eje: 0.04,
    fila: 0,
  },
  {
    id: 'samaritanos',
    nombre: "Los samaritanos",
    corto: "Samaritanos",
    hebreo: "שומרונים",
    significado: "«Guardianes del monte»",
    teologia: ["Pentateuco samaritano", "Monte Gerizim sagrado"],
    roma: ["Autonomía provincial", "Administración local"],
    social: ["Agricultores de Samaria", "Comerciantes regionales"],
    practica: ["Culto alternativo", "Tradiciones propias"],
    eje: 0.45,
    fila: 0,
  },
]

export const ASPECTOS: { clave: 'teologia' | 'roma' | 'social' | 'practica'; nombre: string }[] = [
  { clave: 'teologia', nombre: 'Posición teológica' },
  { clave: 'roma', nombre: 'Relación con Roma' },
  { clave: 'social', nombre: 'Base social' },
  { clave: 'practica', nombre: 'Práctica religiosa' },
]

export const grupo = (id: IdGrupo) => GRUPOS.find((g) => g.id === id)!
