/** Piezas del texto de «El retorno de Cristo», en el orden en que aparecen en cada sección. */
export type Bloque =
  | { tipo: 'parrafo'; texto: string }
  | { tipo: 'subtitulo'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'tarjeta'; bloques: Bloque[] }
  | { tipo: 'versiculo'; texto: string; cita: string }
  | { tipo: 'hitos'; hitos: { titulo: string; parrafos: string[]; citas: string }[] }
  | { tipo: 'terminos'; terminos: { termino: string; texto: string }[] }
  | { tipo: 'escudos'; escudos: { titulo: string; texto: string }[] }
  | { tipo: 'posturas'; posturas: { nombre: string; autores: string; texto: string; items: string[] }[] }
  | { tipo: 'figura'; src: string; alt: string; pie: string }
  | { tipo: 'tabla'; encabezados: string[]; filas: { evento: string; descripcion: string; referencias: string }[] }
  | { tipo: 'nota'; titulo: string; texto: string }
  | { tipo: 'preguntas'; preguntas: { pregunta: string; bloques: Bloque[] }[] }

export type Seccion = { id: string; titulo: string; indice: string; bloques: Bloque[] }
