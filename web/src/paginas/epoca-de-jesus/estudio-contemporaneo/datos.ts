// Datos del linaje y de las 100 profecías, sacados de la página (antes escritos a mano en el JSX).

export interface Estrella {
  periodo: string
  titulo: string
  descripcion: string
  versiculo: string
  referencia: string
  detalle: string
  temas: string[]
}

export const LINAJE: Estrella[] = [
  {
    periodo: "~ 4000 a. C.",
    titulo: "La promesa original",
    descripcion:
      "Después de la caída, Dios pronuncia la primera promesa mesiánica, estableciendo el conflicto entre la simiente de la mujer y la simiente de la serpiente.",
    versiculo:
      "Y pondré enemistad entre ti y la mujer, y entre tu simiente y la simiente suya; ésta te herirá en la cabeza, y tú le herirás en el calcañar.",
    referencia: "Génesis 3:15",
    detalle:
      "Esta promesa, conocida como el «protoevangelio», establece el fundamento de toda la historia redentora. La «simiente de la mujer» se refiere proféticamente a Cristo, quien nacería de una virgen sin intervención humana masculina.",
    temas: ["Promesa primitiva", "Conflicto cósmico", "Nacimiento virginal"],
  },
  {
    periodo: "~ 2000 a. C.",
    titulo: "El pacto abrahámico",
    descripcion:
      "Dios establece su pacto con Abraham, prometiendo que en su simiente serían benditas todas las familias de la tierra.",
    versiculo:
      "En tu simiente serán benditas todas las naciones de la tierra, por cuanto obedeciste a mi voz.",
    referencia: "Génesis 22:18",
    detalle:
      "El pacto con Abraham especifica que el Mesías vendría de su linaje. Pablo aclara en Gálatas 3:16 que esta «simiente» se refiere específicamente a Cristo. El sacrificio de Isaac prefigura el sacrificio del Hijo unigénito de Dios.",
    temas: ["Pacto eterno", "Bendición universal", "Tipo de Cristo"],
  },
  {
    periodo: "~ 1800 a. C.",
    titulo: "La profecía de Judá",
    descripcion:
      "Jacob bendice a sus hijos, especificando que el cetro no se apartaría de Judá hasta que viniera Siloh (el Mesías).",
    versiculo:
      "No será quitado el cetro de Judá, ni el legislador de entre sus pies, hasta que venga Siloh; y a él se congregarán los pueblos.",
    referencia: "Génesis 49:10",
    detalle:
      "Esta profecía establece que el Mesías vendría de la tribu de Judá y tendría autoridad real. «Siloh» significa «paz» o «aquel a quien pertenece», y se refiere al Príncipe de Paz que reinaría eternamente.",
    temas: ["Tribu real", "Autoridad mesiánica", "Paz eterna"],
  },
  {
    periodo: "~ 1000 a. C.",
    titulo: "El pacto con David",
    descripcion:
      "Dios promete a David que su trono sería establecido para siempre y que de su descendencia vendría el Rey eterno.",
    versiculo:
      "Y será afirmada tu casa y tu reino para siempre delante de tu rostro, y tu trono será estable eternamente.",
    referencia: "2 Samuel 7:16",
    detalle:
      "El pacto davídico establece específicamente la casa real de la cual vendría el Mesías. Jesús es llamado «Hijo de David» múltiples veces en el Nuevo Testamento, cumpliendo esta promesa.",
    temas: ["Reino eterno", "Linaje real", "Hijo de David"],
  },
  {
    periodo: "~ 700 a. C.",
    titulo: "Emanuel y el siervo sufriente",
    descripcion:
      "Isaías profetiza sobre el nacimiento virginal de Emanuel y describe detalladamente al Siervo sufriente que cargaría nuestros pecados.",
    versiculo:
      "Por tanto, el Señor mismo os dará señal: He aquí que la virgen concebirá, y dará a luz un hijo, y llamará su nombre Emanuel.",
    referencia: "Isaías 7:14",
    detalle:
      "Isaías proporciona las profecías más detalladas sobre el Mesías, incluidos su nacimiento virginal, su reino eterno y, especialmente, su obra redentora como el Siervo sufriente en el capítulo 53.",
    temas: ["Nacimiento virginal", "Dios con nosotros", "Sacrificio expiatorio"],
  },
  {
    periodo: "~ 700 a. C.",
    titulo: "El lugar del nacimiento",
    descripcion:
      "Miqueas profetiza específicamente que el Mesías nacería en Belén, la ciudad de David.",
    versiculo:
      "Pero tú, Belén Efrata, pequeña para estar entre las familias de Judá, de ti me saldrá el que será Señor en Israel; y sus salidas son desde el principio, desde los días de la eternidad.",
    referencia: "Miqueas 5:2",
    detalle:
      "Esta profecía es tan específica que los escribas la citaron a Herodes cuando los magos preguntaron dónde había nacido el rey de los judíos. Nótese la referencia a la eternidad del Mesías.",
    temas: ["Ubicación específica", "Ciudad de David", "Eternidad del Mesías"],
  },
  {
    periodo: "Durante el cautiverio",
    titulo: "Preservación del linaje",
    descripcion:
      "A través de períodos de cautiverio y restauración, Dios preservó meticulosamente los registros genealógicos del linaje mesiánico.",
    versiculo:
      "Libro de la genealogía de Jesucristo, hijo de David, hijo de Abraham.",
    referencia: "Mateo 1:1",
    detalle:
      "Las genealogías de Mateo y Lucas demuestran que Jesús tenía derecho legal y natural al trono de David. Mateo traza el linaje legal a través de José, mientras Lucas probablemente sigue el linaje de María.",
    temas: ["Preservación divina", "Derecho legal", "Cumplimiento exacto"],
  },
  {
    periodo: "~ 6–4 a. C.",
    titulo: "El cumplimiento en Cristo",
    descripcion:
      "Todas las promesas y profecías encuentran su cumplimiento perfecto en Jesucristo, nacido de la virgen María en Belén de Judea.",
    versiculo:
      "Todo esto aconteció para que se cumpliese lo dicho por el Señor por medio del profeta, cuando dijo: He aquí, una virgen concebirá y dará a luz un hijo, y llamarás su nombre Emanuel.",
    referencia: "Mateo 1:22-23",
    detalle:
      "El nacimiento de Jesús marca el cumplimiento de siglos de promesas proféticas. Cada detalle (desde su linaje hasta el lugar de su nacimiento) confirma que él es el Mesías prometido.",
    temas: ["Cumplimiento perfecto", "Mesías prometido", "Dios hecho hombre"],
  },
]

export type Categoria = 'nacimiento' | 'ministerio' | 'sufrimiento' | 'resurreccion' | 'caracter' | 'reino'

export const CATEGORIAS: { id: Categoria; nombre: string }[] = [
  { id: 'nacimiento', nombre: 'Nacimiento' },
  { id: 'ministerio', nombre: 'Ministerio' },
  { id: 'sufrimiento', nombre: 'Sufrimiento' },
  { id: 'resurreccion', nombre: 'Resurrección' },
  { id: 'caracter', nombre: 'Carácter' },
  { id: 'reino', nombre: 'Reino' },
]

export interface Profecia {
  n: number
  categoria: Categoria
  titulo: string
  profecia: string
  cumplimiento: string
}

export const PROFECIAS: Profecia[] = [
  { n: 1, categoria: 'nacimiento', titulo: "Simiente de la mujer", profecia: "Génesis 3:15", cumplimiento: "Gálatas 4:4" },
  { n: 2, categoria: 'nacimiento', titulo: "Descendiente de Abraham", profecia: "Génesis 12:3", cumplimiento: "Mateo 1:1" },
  { n: 3, categoria: 'nacimiento', titulo: "Descendiente de Isaac", profecia: "Génesis 17:19", cumplimiento: "Lucas 3:34" },
  { n: 4, categoria: 'nacimiento', titulo: "Descendiente de Jacob", profecia: "Números 24:17", cumplimiento: "Lucas 3:34" },
  { n: 5, categoria: 'nacimiento', titulo: "De la tribu de Judá", profecia: "Génesis 49:10", cumplimiento: "Lucas 3:33" },
  { n: 6, categoria: 'nacimiento', titulo: "Heredero del trono de David", profecia: "Isaías 9:7", cumplimiento: "Lucas 1:32-33" },
  { n: 7, categoria: 'nacimiento', titulo: "Nacimiento virginal", profecia: "Isaías 7:14", cumplimiento: "Mateo 1:23" },
  { n: 8, categoria: 'nacimiento', titulo: "Nacido en Belén", profecia: "Miqueas 5:2", cumplimiento: "Mateo 2:1" },
  { n: 9, categoria: 'nacimiento', titulo: "La matanza de los inocentes", profecia: "Jeremías 31:15", cumplimiento: "Mateo 2:16-18" },
  { n: 10, categoria: 'nacimiento', titulo: "Huida a Egipto", profecia: "Oseas 11:1", cumplimiento: "Mateo 2:14-15" },
  { n: 11, categoria: 'nacimiento', titulo: "Llamado de Nazaret", profecia: "Isaías 11:1", cumplimiento: "Mateo 2:23" },
  { n: 12, categoria: 'nacimiento', titulo: "Precedido por un precursor", profecia: "Isaías 40:3", cumplimiento: "Mateo 3:1-2" },
  { n: 13, categoria: 'nacimiento', titulo: "Ungido con el Espíritu", profecia: "Isaías 11:2", cumplimiento: "Mateo 3:16-17" },
  { n: 14, categoria: 'nacimiento', titulo: "Tiempo de su ministerio", profecia: "Daniel 9:25", cumplimiento: "Lucas 3:1" },
  { n: 15, categoria: 'nacimiento', titulo: "Nacido cuando el cetro se apartó", profecia: "Génesis 49:10", cumplimiento: "Lucas 2:1-7" },
  { n: 16, categoria: 'ministerio', titulo: "Ministerio en Galilea", profecia: "Isaías 9:1-2", cumplimiento: "Mateo 4:12-16" },
  { n: 17, categoria: 'ministerio', titulo: "Hablará en parábolas", profecia: "Salmo 78:2", cumplimiento: "Mateo 13:34" },
  { n: 18, categoria: 'ministerio', titulo: "Sanará a los quebrantados", profecia: "Isaías 61:1-2", cumplimiento: "Lucas 4:18-19" },
  { n: 19, categoria: 'ministerio', titulo: "Será sacerdote", profecia: "Salmo 110:4", cumplimiento: "Hebreos 3:1" },
  { n: 20, categoria: 'ministerio', titulo: "Será profeta", profecia: "Deuteronomio 18:15", cumplimiento: "Juan 6:14" },
  { n: 21, categoria: 'ministerio', titulo: "Será rey", profecia: "Salmo 2:6", cumplimiento: "Mateo 27:37" },
  { n: 22, categoria: 'ministerio', titulo: "Tendrá celo por el templo", profecia: "Salmo 69:9", cumplimiento: "Juan 2:15-17" },
  { n: 23, categoria: 'ministerio', titulo: "Entrada triunfal", profecia: "Zacarías 9:9", cumplimiento: "Mateo 21:4-5" },
  { n: 24, categoria: 'ministerio', titulo: "Piedra rechazada", profecia: "Salmo 118:22", cumplimiento: "1 Pedro 2:7" },
  { n: 25, categoria: 'ministerio', titulo: "Luz para los gentiles", profecia: "Isaías 60:3", cumplimiento: "Hechos 13:47-48" },
  { n: 26, categoria: 'ministerio', titulo: "Resucitará a los muertos", profecia: "Isaías 26:19", cumplimiento: "Juan 11:43-44" },
  { n: 27, categoria: 'ministerio', titulo: "Sanará a los ciegos", profecia: "Isaías 35:5", cumplimiento: "Mateo 9:27-30" },
  { n: 28, categoria: 'ministerio', titulo: "Sanará a los sordos", profecia: "Isaías 35:5", cumplimiento: "Marcos 7:32-35" },
  { n: 29, categoria: 'ministerio', titulo: "Sanará a los cojos", profecia: "Isaías 35:6", cumplimiento: "Mateo 11:5" },
  { n: 30, categoria: 'ministerio', titulo: "No quebrantará la caña", profecia: "Isaías 42:3", cumplimiento: "Mateo 12:15-21" },
  { n: 31, categoria: 'sufrimiento', titulo: "Traicionado por un amigo", profecia: "Salmo 41:9", cumplimiento: "Lucas 22:47-48" },
  { n: 32, categoria: 'sufrimiento', titulo: "Vendido por 30 piezas de plata", profecia: "Zacarías 11:12", cumplimiento: "Mateo 26:15" },
  { n: 33, categoria: 'sufrimiento', titulo: "Dinero devuelto", profecia: "Zacarías 11:13", cumplimiento: "Mateo 27:5" },
  { n: 34, categoria: 'sufrimiento', titulo: "Compra del campo del alfarero", profecia: "Zacarías 11:13", cumplimiento: "Mateo 27:7" },
  { n: 35, categoria: 'sufrimiento', titulo: "Abandonado por los discípulos", profecia: "Zacarías 13:7", cumplimiento: "Marcos 14:50" },
  { n: 36, categoria: 'sufrimiento', titulo: "Acusado por falsos testigos", profecia: "Salmo 35:11", cumplimiento: "Marcos 14:57" },
  { n: 37, categoria: 'sufrimiento', titulo: "Permanecerá en silencio", profecia: "Isaías 53:7", cumplimiento: "Marcos 15:4-5" },
  { n: 38, categoria: 'sufrimiento', titulo: "Herido y molido", profecia: "Isaías 53:5", cumplimiento: "Mateo 27:26" },
  { n: 39, categoria: 'sufrimiento', titulo: "Azotado y escupido", profecia: "Isaías 50:6", cumplimiento: "Mateo 26:67" },
  { n: 40, categoria: 'sufrimiento', titulo: "Objeto de burla", profecia: "Salmo 22:7-8", cumplimiento: "Lucas 23:35" },
  { n: 41, categoria: 'sufrimiento', titulo: "Caerá bajo la cruz", profecia: "Salmo 109:24-25", cumplimiento: "Juan 19:17" },
  { n: 42, categoria: 'sufrimiento', titulo: "Manos y pies horadados", profecia: "Salmo 22:16", cumplimiento: "Lucas 23:33" },
  { n: 43, categoria: 'sufrimiento', titulo: "Crucificado con ladrones", profecia: "Isaías 53:12", cumplimiento: "Marcos 15:27" },
  { n: 44, categoria: 'sufrimiento', titulo: "Intercederá por los agresores", profecia: "Isaías 53:12", cumplimiento: "Lucas 23:34" },
  { n: 45, categoria: 'sufrimiento', titulo: "Rechazado por su pueblo", profecia: "Isaías 53:3", cumplimiento: "Juan 7:5,48" },
  { n: 46, categoria: 'sufrimiento', titulo: "Odiado sin causa", profecia: "Salmo 69:4", cumplimiento: "Juan 15:25" },
  { n: 47, categoria: 'sufrimiento', titulo: "Sus amigos permanecen lejos", profecia: "Salmo 38:11", cumplimiento: "Lucas 23:49" },
  { n: 48, categoria: 'sufrimiento', titulo: "Se repartirán sus vestidos", profecia: "Salmo 22:18", cumplimiento: "Juan 19:23-24" },
  { n: 49, categoria: 'sufrimiento', titulo: "Sed y vinagre", profecia: "Salmo 69:21", cumplimiento: "Mateo 27:34" },
  { n: 50, categoria: 'sufrimiento', titulo: "Sus palabras: \"Dios mío\"", profecia: "Salmo 22:1", cumplimiento: "Mateo 27:46" },
  { n: 51, categoria: 'sufrimiento', titulo: "Encomienda su espíritu", profecia: "Salmo 31:5", cumplimiento: "Lucas 23:46" },
  { n: 52, categoria: 'sufrimiento', titulo: "No se quebrarán sus huesos", profecia: "Salmo 34:20", cumplimiento: "Juan 19:33" },
  { n: 53, categoria: 'sufrimiento', titulo: "Su costado traspasado", profecia: "Zacarías 12:10", cumplimiento: "Juan 19:34" },
  { n: 54, categoria: 'sufrimiento', titulo: "Enterrado con los ricos", profecia: "Isaías 53:9", cumplimiento: "Mateo 27:57-60" },
  { n: 55, categoria: 'sufrimiento', titulo: "Tinieblas sobre la tierra", profecia: "Amós 8:9", cumplimiento: "Mateo 27:45" },
  { n: 56, categoria: 'resurreccion', titulo: "Su resurrección", profecia: "Salmo 16:10", cumplimiento: "Marcos 16:6-7" },
  { n: 57, categoria: 'resurreccion', titulo: "Su ascensión", profecia: "Salmo 68:18", cumplimiento: "Lucas 24:51" },
  { n: 58, categoria: 'resurreccion', titulo: "Se sentará a la diestra", profecia: "Salmo 110:1", cumplimiento: "Hebreos 1:3" },
  { n: 59, categoria: 'resurreccion', titulo: "Será exaltado", profecia: "Isaías 52:13", cumplimiento: "Filipenses 2:9-11" },
  { n: 60, categoria: 'resurreccion', titulo: "Será llamado Señor", profecia: "Salmo 110:1", cumplimiento: "Lucas 2:11" },
  { n: 61, categoria: 'caracter', titulo: "Existencia eterna", profecia: "Miqueas 5:2", cumplimiento: "Juan 8:58" },
  { n: 62, categoria: 'caracter', titulo: "Será llamado Dios", profecia: "Isaías 40:3", cumplimiento: "Juan 1:23" },
  { n: 63, categoria: 'caracter', titulo: "Será Emanuel", profecia: "Isaías 7:14", cumplimiento: "Mateo 1:23" },
  { n: 64, categoria: 'caracter', titulo: "Será el Hijo de Dios", profecia: "Salmo 2:7", cumplimiento: "Mateo 3:17" },
  { n: 65, categoria: 'caracter', titulo: "Será el buen pastor", profecia: "Ezequiel 34:23", cumplimiento: "Juan 10:11" },
  { n: 66, categoria: 'caracter', titulo: "Será Dios fuerte", profecia: "Isaías 9:6", cumplimiento: "Juan 1:1" },
  { n: 67, categoria: 'caracter', titulo: "Padre eterno", profecia: "Isaías 9:6", cumplimiento: "Juan 10:30" },
  { n: 68, categoria: 'caracter', titulo: "Príncipe de paz", profecia: "Isaías 9:6", cumplimiento: "Juan 16:33" },
  { n: 69, categoria: 'caracter', titulo: "Será adorado", profecia: "Salmo 45:11", cumplimiento: "Mateo 2:2" },
  { n: 70, categoria: 'caracter', titulo: "Será imparcial", profecia: "Isaías 11:3", cumplimiento: "Juan 7:24" },
  { n: 71, categoria: 'caracter', titulo: "Será justo", profecia: "Jeremías 23:5", cumplimiento: "Juan 5:30" },
  { n: 72, categoria: 'caracter', titulo: "Será misericordioso", profecia: "Isaías 42:3", cumplimiento: "Mateo 12:15" },
  { n: 73, categoria: 'caracter', titulo: "Será verdadero", profecia: "Isaías 25:1", cumplimiento: "Juan 14:6" },
  { n: 74, categoria: 'caracter', titulo: "Sin pecado", profecia: "Isaías 53:9", cumplimiento: "1 Pedro 2:22" },
  { n: 75, categoria: 'caracter', titulo: "Su naturaleza espiritual", profecia: "Malaquías 3:1", cumplimiento: "Juan 4:24" },
  { n: 76, categoria: 'reino', titulo: "Reino eterno", profecia: "Daniel 7:14", cumplimiento: "Lucas 1:33" },
  { n: 77, categoria: 'reino', titulo: "Conquistará la muerte", profecia: "Isaías 25:8", cumplimiento: "1 Corintios 15:54" },
  { n: 78, categoria: 'reino', titulo: "Reinará sobre las naciones", profecia: "Salmo 72:11", cumplimiento: "Filipenses 2:10" },
  { n: 79, categoria: 'reino', titulo: "El gobierno estará sobre su hombro", profecia: "Isaías 9:6", cumplimiento: "Mateo 28:18" },
  { n: 80, categoria: 'reino', titulo: "Su reino no tendrá fin", profecia: "Daniel 2:44", cumplimiento: "Lucas 1:33" },
  { n: 81, categoria: 'reino', titulo: "Juez de las naciones", profecia: "Isaías 2:4", cumplimiento: "Juan 5:22" },
  { n: 82, categoria: 'reino', titulo: "Rey de reyes", profecia: "Salmo 72:11", cumplimiento: "Apocalipsis 17:14" },
  { n: 83, categoria: 'reino', titulo: "Señor de señores", profecia: "Deuteronomio 10:17", cumplimiento: "Apocalipsis 17:14" },
  { n: 84, categoria: 'reino', titulo: "Su venida en gloria", profecia: "Isaías 40:5", cumplimiento: "Mateo 24:30" },
  { n: 85, categoria: 'reino', titulo: "Regeneración de Israel", profecia: "Isaías 60:1-3", cumplimiento: "Romanos 11:26" },
  { n: 86, categoria: 'reino', titulo: "Piedra angular", profecia: "Salmo 118:22", cumplimiento: "Efesios 2:20" },
  { n: 87, categoria: 'reino', titulo: "Nueva Jerusalén", profecia: "Isaías 65:17", cumplimiento: "Apocalipsis 21:1" },
  { n: 88, categoria: 'reino', titulo: "Restauración universal", profecia: "Isaías 11:6", cumplimiento: "Romanos 8:19-21" },
  { n: 89, categoria: 'reino', titulo: "Paz eterna", profecia: "Isaías 2:4", cumplimiento: "Efesios 2:14" },
  { n: 90, categoria: 'reino', titulo: "Gloria de Dios revelada", profecia: "Isaías 40:5", cumplimiento: "Juan 1:14" },
  { n: 91, categoria: 'reino', titulo: "Nombre sobre todo nombre", profecia: "Isaías 45:23", cumplimiento: "Filipenses 2:9-11" },
  { n: 92, categoria: 'reino', titulo: "Emanuel: Dios con nosotros", profecia: "Isaías 7:14", cumplimiento: "Apocalipsis 21:3" },
  { n: 93, categoria: 'reino', titulo: "Consumación del tiempo", profecia: "Daniel 2:44", cumplimiento: "1 Corintios 15:24" },
  { n: 94, categoria: 'reino', titulo: "Todo ojo le verá", profecia: "Zacarías 12:10", cumplimiento: "Apocalipsis 1:7" },
  { n: 95, categoria: 'reino', titulo: "Alfa y Omega", profecia: "Isaías 44:6", cumplimiento: "Apocalipsis 1:8" },
  { n: 96, categoria: 'reino', titulo: "Cordero de Dios", profecia: "Isaías 53:7", cumplimiento: "Juan 1:29" },
  { n: 97, categoria: 'reino', titulo: "León de Judá", profecia: "Génesis 49:9", cumplimiento: "Apocalipsis 5:5" },
  { n: 98, categoria: 'reino', titulo: "Raíz de David", profecia: "Isaías 11:1", cumplimiento: "Apocalipsis 22:16" },
  { n: 99, categoria: 'reino', titulo: "Estrella de Jacob", profecia: "Números 24:17", cumplimiento: "Apocalipsis 22:16" },
  { n: 100, categoria: 'reino', titulo: "Eternidad del Mesías", profecia: "Salmo 102:25-27", cumplimiento: "Hebreos 1:10-12" },
]

/** Quita tildes y mayúsculas para buscar «isaias» y encontrar «Isaías». */
export const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** Profecías que coinciden con la categoría (o todas) y con lo escrito. */
export function filtrar(lista: Profecia[], categoria: Categoria | 'todas', busqueda: string) {
  const q = normalizar(busqueda.trim())
  return lista.filter(
    (p) =>
      (categoria === 'todas' || p.categoria === categoria) &&
      (!q || normalizar(`${p.titulo} ${p.profecia} ${p.cumplimiento}`).includes(q)),
  )
}
