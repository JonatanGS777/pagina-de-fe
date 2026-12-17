/* Texto copiado tal cual de page/Estudios Exegéticos/lectura-anual.html, salvo dos cambios aprobados por el
 * usuario (2026-12-17): la tarjeta del plan temático dice «8 temas» (decía 52; el plan tiene 8) y las citas de
 * Spurgeon y Wesley, que no tenían fuente, se cambian por citas comprobadas (CITAS, en este mismo archivo). */

export const PORTADA = {
  etiqueta: 'Almanaque perpetuo · plan de lectura',
  titulo: 'Plan de lectura bíblica anual',
  texto:
    'Cultiva un hábito de lectura diaria de la Palabra de Dios con nuestros planes estructurados y personalizables para transformar tu vida espiritual.',
  boton: 'Ver planes de lectura',
} as const

export const INTRO = {
  titulo: '¿Por qué un plan de lectura anual?',
  texto: 'La lectura sistemática de la Biblia nos permite:',
  rasgos: [
    'Conocer la Palabra de Dios de manera ordenada y completa',
    'Desarrollar disciplina espiritual y constancia en nuestra relación con Dios',
    'Profundizar en el conocimiento bíblico y crecer en sabiduría',
    'Fortalecer nuestra fe a través de la revelación progresiva de la Palabra',
    'Recibir dirección divina para nuestras decisiones cotidianas',
  ],
  versiculo:
    '"Él respondió y dijo: Escrito está: No solo de pan vivirá el hombre, sino de toda palabra que sale de la boca de Dios."',
  cita: 'Mateo 4:4',
} as const

export const PLANES = {
  titulo: 'Planes de lectura personalizados',
  subtitulo: 'Elige el plan que mejor se adapte a tu ritmo de vida y objetivos espirituales',
  boton: 'Ver plan',
  planes: [
    {
      id: 'plan-cronologico',
      titulo: 'Plan cronológico',
      subtitulo: 'Lectura bíblica en orden histórico',
      rasgos: [
        'Lee la Biblia en el orden en que ocurrieron los eventos',
        'Comprende mejor el contexto histórico',
        'Conecta profecías con su cumplimiento',
        'Aproximadamente 15–20 minutos diarios',
        'Incluye guía de estudio contextual',
      ],
    },
    {
      id: 'plan-tematico',
      titulo: 'Plan temático',
      subtitulo: 'Lectura organizada por temas',
      rasgos: [
        'Explora la Biblia por temas específicos',
        'Ideal para estudios doctrinales',
        'Incluye 8 temas fundamentales',
        'Aproximadamente 15 minutos diarios',
        'Preguntas de reflexión incluidas',
      ],
    },
    {
      id: 'plan-devocional',
      titulo: 'Plan devocional',
      subtitulo: 'Lectura meditativa y reflexiva',
      rasgos: [
        'Pasajes seleccionados para meditación profunda',
        'Incluye guías de oración diaria',
        'Enfoque en aplicación personal',
        'Aproximadamente 10 minutos diarios',
        'Ideal para nuevos creyentes',
      ],
    },
    {
      id: 'plan-acelerado',
      titulo: 'Plan acelerado',
      subtitulo: 'Lectura intensiva y completa',
      rasgos: [
        'Lectura de toda la Biblia en solo 90 días',
        'Mayor cantidad de texto por día',
        'Visión panorámica de la Escritura',
        'Aproximadamente 45–60 minutos diarios',
        'Ideal para lectores experimentados',
      ],
    },
  ],
} as const

export const JORNADA = {
  titulo: 'Comienza tu jornada bíblica',
  texto: 'Selecciona el plan que mejor se adapte a tus necesidades',
  intro: 'La lectura sistemática de la Biblia completa es una práctica transformadora que te permitirá:',
  rasgos: [
    'Comprender el arco completo de la historia redentora de Dios',
    'Descubrir conexiones entre diferentes partes de las Escrituras',
    'Desarrollar una base sólida para tu vida espiritual',
    'Experimentar la guía del Espíritu Santo a través de toda la Palabra',
  ],
  cierre:
    'Explora los planes detallados con los botones "Ver plan" y elige el que mejor se adapte a tu estilo de aprendizaje y a tus preferencias.',
} as const

export const CONSEJOS = {
  titulo: 'Consejos para una lectura efectiva',
  subtitulo: 'Maximiza el impacto de tu tiempo en la Palabra con estos consejos prácticos',
  items: [
    {
      titulo: 'Establece un horario',
      texto:
        'Aparta un tiempo específico cada día para tu lectura bíblica. La constancia es clave para formar un hábito duradero. Muchos encuentran que las primeras horas de la mañana son ideales para comenzar el día con la Palabra.',
    },
    {
      titulo: 'Crea un espacio dedicado',
      texto:
        'Designa un lugar tranquilo y cómodo para tu tiempo de lectura, libre de distracciones. Este espacio dedicado ayudará a tu mente a entrar en modo de estudio y reflexión más fácilmente.',
    },
    {
      titulo: 'Método de estudio',
      texto:
        'Usa el método de Observación, Interpretación y Aplicación. Primero observa lo que dice el texto, luego interpreta su significado original, y finalmente aplícalo a tu vida actual.',
    },
    {
      titulo: 'Lectura con propósito',
      texto:
        'Antes de comenzar, establece una intención clara. ¿Estás buscando dirección, consuelo, sabiduría o conocimiento? Ora antes de leer, pidiendo al Espíritu Santo que te guíe y revele verdades.',
    },
    {
      titulo: 'Lleva un diario',
      texto:
        'Registra tus reflexiones, preguntas y aplicaciones personales en un diario de estudio bíblico. Esto te ayudará a procesar lo que estás aprendiendo y a recordarlo mejor.',
    },
    {
      titulo: 'Comparte lo aprendido',
      texto:
        'Comenta tus descubrimientos con amigos o en un grupo de estudio bíblico. Enseñar a otros es una de las mejores maneras de afianzar tu propia comprensión.',
    },
  ],
} as const

export const MINISTROS = {
  titulo: 'La palabra según grandes ministros',
  subtitulo: 'Lo que han dicho grandes ministros sobre la lectura diaria de la Biblia',
} as const

export const RECURSOS = {
  titulo: 'Recursos complementarios',
  subtitulo: 'Herramientas adicionales para profundizar en tu estudio bíblico',
  boton: 'Explorar',
  items: [
    {
      titulo: 'Comentarios bíblicos',
      texto:
        'Accede a reconocidos comentarios que te ayudarán a comprender el contexto histórico y cultural de los pasajes que estás leyendo.',
      enlace: 'diccionarios-comentarios.html',
    },
    {
      titulo: 'Aplicaciones bíblicas',
      texto:
        'Descubre las mejores aplicaciones para leer, estudiar y memorizar la Biblia en cualquier momento y lugar.',
      enlace: 'software-biblico.html',
    },
    {
      titulo: 'Estudio de idiomas bíblicos',
      texto:
        'Conoce conceptos básicos de hebreo, arameo y griego para enriquecer tu comprensión de los textos originales.',
      enlace: 'idiomas-biblia.html',
    },
  ],
} as const

export const CIERRE = {
  versiculo:
    '"Porque la palabra de Dios es viva y eficaz, y más cortante que toda espada de dos filos; penetra hasta partir el alma y el espíritu, las coyunturas y los tuétanos, y discierne los pensamientos y las intenciones del corazón."',
  cita: 'Hebreos 4:12',
} as const

/** Citas comprobadas. Wesley, de su edición en español; Spurgeon, traducción propia del sermón en inglés. */
export const CITAS = [
  {
    autor: 'John Wesley',
    cargo: 'Fundador del movimiento metodista',
    foto: 'images/joven-John-Wesley.webp',
    texto:
      '…Sólo una cosa deseo saber: el camino al cielo; cómo llegar a salvo a esa costa feliz. Dios mismo se ha dignado mostrar el camino. Para eso fue que vino desde el cielo. Lo ha escrito en un libro. ¡Dadme ese libro! ¡A cualquier precio, dadme el Libro de Dios! Lo tengo. Me basta con el conocimiento que hay en él. Quiero ser homo unius libri.',
    fuente:
      'Prefacio a los Sermones (1746). En Obras de Wesley, tomo I, ed. Justo L. González, Wesley Heritage Foundation, págs. 20 y 21.',
  },
  {
    autor: 'Charles H. Spurgeon',
    cargo: 'Reconocido predicador y teólogo',
    foto: 'images/Charles_Haddon_Spurgeon_by_Alexander_Melville.jpg',
    texto:
      'Ha leído la Biblia hasta que su alma misma quedó empapada de la Escritura… Pinchadlo en cualquier parte y su sangre es bíblica; la esencia misma de la Biblia brota de él. No puede hablar sin citar un texto, porque su alma está llena de la Palabra de Dios.',
    fuente:
      'Sobre John Bunyan, en el sermón «The Last Words of Christ on the Cross» (25 de junio de 1882), Metropolitan Tabernacle Pulpit, vol. 45. Traducción propia.',
  },
] as const
