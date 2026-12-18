/** Piezas del texto de «Base profética», en el orden en que aparecen en cada sección. */
export type Bloque =
  | { tipo: 'parrafo'; texto: string }
  | { tipo: 'subtitulo'; texto: string }
  | { tipo: 'grupo'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'caja'; titulo: string; items: string[] }
  | { tipo: 'tarjeta'; bloques: Bloque[] }
  | { tipo: 'versiculo'; texto: string; cita: string }
  | { tipo: 'dicho'; texto: string; autor: string }
  | { tipo: 'libro'; nombre: string; referencia: string; texto: string; items: string[] }
  | { tipo: 'promesa'; pasos: { texto: string; cita: string }[] }

export type Seccion = { id: string; titulo: string; indice: string; bloques: Bloque[] }
