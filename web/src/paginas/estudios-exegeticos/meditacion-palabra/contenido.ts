/*
 * Texto de la página Meditación en la Palabra, copiado tal cual de la página original
 * (page/Estudios Exegéticos/meditacion-palabra.html), sin añadir ni cambiar nada. Los mensajes de la
 * herramienta salen del script de esa misma página.
 */

export const PORTADA = {
  titulo: 'Meditación en la Palabra',
  texto:
    'Descubre cómo profundizar en las Escrituras a través de la meditación bíblica, una práctica espiritual que transforma la mente y el corazón.',
  botones: ['Comenzar', 'Herramienta de meditación'],
}

export const QUE_ES = {
  titulo: '¿Qué es la meditación bíblica?',
  parrafo:
    'La meditación bíblica es diferente de otras formas de meditación. No consiste en vaciar la mente, sino en llenarla con la Palabra de Dios. Es el arte de reflexionar profundamente sobre las Escrituras y permitir que penetren en nuestro corazón y transformen nuestra vida.',
  salmo: {
    antes: 'En el Salmo 1:2–3, leemos sobre el hombre bienaventurado:',
    cita: '"Sino que en la ley de Jehová está su delicia, y en su ley medita de día y de noche. Será como árbol plantado junto a corrientes de aguas, que da su fruto en su tiempo, y su hoja no cae; y todo lo que hace, prosperará."',
  },
  josue: {
    texto:
      '"Este libro de la ley no se apartará de tu boca, sino que meditarás en él día y noche, para que guardes y hagas conforme a todo lo que en él está escrito; porque entonces harás prosperar tu camino, y todo te saldrá bien."',
    ref: 'Josué 1:8',
  },
}

export const PASOS = {
  titulo: 'El proceso de meditación bíblica',
  texto:
    'La meditación bíblica es un proceso que implica varios aspectos para ayudarte a sumergirte profundamente en la Palabra de Dios. Aquí te presentamos un enfoque estructurado:',
  pasos: [
    {
      titulo: 'Preparación',
      texto:
        'Crea un espacio tranquilo y libre de distracciones. Prepara tu corazón a través de la oración, pidiendo al Espíritu Santo que te guíe.',
      puntos: [
        'Elige un momento específico del día',
        'Encuentra un lugar tranquilo',
        'Apaga dispositivos electrónicos',
        'Ten a mano tu Biblia y un cuaderno',
      ],
    },
    {
      titulo: 'Selección',
      texto:
        'Elige un pasaje corto de la Escritura. Puede ser un solo versículo o un párrafo breve. Es preferible profundizar en poco contenido que leer superficialmente muchos versículos.',
      puntos: [
        'Los Salmos son excelentes para comenzar',
        'Los Evangelios revelan la persona de Cristo',
        'Las Epístolas ofrecen enseñanza profunda',
        'Proverbios proporciona sabiduría práctica',
      ],
    },
    {
      titulo: 'Lectura',
      texto:
        'Lee el pasaje varias veces, lentamente. Permite que cada palabra penetre en tu mente. Lee en voz alta, luego en silencio, cambiando el énfasis en diferentes palabras.',
      puntos: [
        'Primera lectura: comprensión general',
        'Segunda lectura: identifica palabras clave',
        'Tercera lectura: busca conexiones con otros pasajes',
        'Cuarta lectura: personaliza el mensaje',
      ],
    },
    {
      titulo: 'Reflexión',
      texto:
        'Reflexiona sobre el significado del texto. Hazte preguntas como: ¿Qué me dice este pasaje sobre Dios? ¿Sobre mí mismo? ¿Qué acción me invita a tomar?',
      puntos: [
        'Observación: ¿Qué dice el texto?',
        'Interpretación: ¿Qué significa?',
        'Aplicación: ¿Cómo me afecta?',
        'Implementación: ¿Qué haré al respecto?',
      ],
    },
    {
      titulo: 'Oración',
      texto:
        'Convierte tus reflexiones en oración. Habla con Dios sobre lo que has descubierto y cómo te sientes al respecto. Pide su ayuda para aplicar lo aprendido.',
      puntos: [
        'Adoración: Celebra quién es Dios',
        'Confesión: Reconoce tus faltas',
        'Acción de gracias: Expresa gratitud',
        'Súplica: Presenta tus peticiones',
      ],
    },
    {
      titulo: 'Contemplación',
      texto:
        'Permanece en silencio ante Dios, permitiendo que el mensaje del texto resuene en tu corazón. Escucha atentamente lo que el Espíritu Santo quiere comunicarte.',
      puntos: [
        'Aquieta tu mente y corazón',
        'Enfócate en la presencia de Dios',
        'Recibe su amor y sabiduría',
        'Permanece en un estado receptivo',
      ],
    },
  ],
}

export const HERRAMIENTA = {
  titulo: 'Herramienta de meditación',
  texto:
    'Busca cualquier versículo por referencia, pide uno al azar o por tema, y usa el temporizador para guiar tu tiempo de meditación en silencio:',
  cabecera: {
    titulo: 'Búsqueda de versículos',
    texto:
      'Texto en vivo de una Biblia Reina-Valera de dominio público (1909), sin claves ni datos privados de por medio.',
  },
  tipo: {
    etiqueta: 'Tipo de búsqueda:',
    opciones: [
      { valor: 'reference', texto: 'Por referencia' },
      { valor: 'random', texto: 'Versículo aleatorio' },
      { valor: 'keyword', texto: 'Por tema' },
    ],
  },
  libro: { etiqueta: 'Libro:', ejemplo: 'Juan, Salmos, Romanos...' },
  capitulo: { etiqueta: 'Capítulo:', ejemplo: '3' },
  versiculo: { etiqueta: 'Versículo (opcional):', ejemplo: '16 o 16-18' },
  tema: {
    etiqueta: 'Tema:',
    opciones: [
      { valor: 'amor', texto: 'Amor' },
      { valor: 'esperanza', texto: 'Esperanza' },
      { valor: 'fe', texto: 'Fe' },
      { valor: 'paz', texto: 'Paz' },
      { valor: 'gozo', texto: 'Gozo' },
      { valor: 'sabiduria', texto: 'Sabiduría' },
      { valor: 'perdon', texto: 'Perdón' },
      { valor: 'fortaleza', texto: 'Fortaleza' },
      { valor: 'oracion', texto: 'Oración' },
      { valor: 'salvacion', texto: 'Salvación' },
    ],
  },
  boton: 'Buscar versículo',
  vacio: 'Busca un versículo, pide uno al azar o elige un tema para comenzar tu meditación',
  anterior: 'Versículo anterior',
  pausa: 'Iniciar/Pausar meditación',
  siguiente: 'Siguiente versículo',
  ajustar: 'Ajustar tiempo',
}

export const MENSAJES = {
  faltaLibro: 'Por favor ingresa el nombre del libro',
  faltaCapitulo: 'Por favor ingresa el número del capítulo',
  versiculoMal: 'El versículo debe ser un número (16) o un rango (16-18)',
  noVersiculo: 'No se encontró ese versículo. Revisa el libro, capítulo y versículo.',
  noCapitulo: 'No se encontró ese capítulo. Revisa el libro y el número de capítulo.',
  cargado: '¡Versículo cargado correctamente!',
}

/** «No se reconoce el libro "…". Prueba con…», tal como en la página vieja. */
export const libroDesconocido = (libro: string) =>
  `No se reconoce el libro "${libro}". Prueba con el nombre completo en español, ej: Juan, Génesis, 1 Corintios.`
