/* Texto de la introducción vieja (page/Tiempo del Fin/introduccion.html), copiado sin cambios por un extractor. */

export const PORTADA = {
  etiqueta: 'Tiempo del fin',
  titulo: 'Introducción al tiempo del fin',
  texto:
    'Explorando las profecías bíblicas sobre los últimos tiempos y el regreso de Cristo desde una perspectiva escritural sólida, examinando las señales y preparándonos para su venida.',
  botones: ['Fundamentos bíblicos', 'Las señales'],
} as const

export const FUNDAMENTOS = {
  etiqueta: 'Cimientos escriturales',
  titulo: 'Fundamentos de la escatología bíblica',
  texto: 'Comprendiendo las bases bíblicas de los estudios del fin de los tiempos',
  tarjetas: [
    {
      titulo: 'Base profética',
      texto:
        'Las escrituras tanto del Antiguo como del Nuevo Testamento contienen numerosas profecías sobre el tiempo del fin. Desde Daniel hasta Apocalipsis, Dios ha revelado su plan para la consumación de la historia.',
      href: 'fundamentos/base-profetica.html',
      enlace: 'Leer más',
    },
    {
      titulo: 'El retorno de Cristo',
      texto:
        'La promesa del regreso de Jesucristo es una doctrina central en la escatología cristiana. Su venida gloriosa traerá juicio, redención final y el establecimiento de su reino eterno.',
      href: 'fundamentos/retorno-cristo.html',
      enlace: 'Leer más',
    },
    {
      titulo: 'El plan divino',
      texto:
        'Los eventos del tiempo del fin no son aleatorios, sino parte del soberano plan de Dios para redimir a su creación y establecer su reino eterno, revelando su justicia y misericordia.',
      href: 'fundamentos/plan-divino.html',
      enlace: 'Leer más',
    },
  ],
} as const

export const CITA = {
  texto:
    '"Y he aquí yo vengo pronto, y mi galardón conmigo, para recompensar a cada uno según sea su obra. Yo soy el Alfa y la Omega, el principio y el fin, el primero y el último."',
  cita: 'Apocalipsis 22:12-13',
} as const

export const SENALES = {
  etiqueta: 'Vigilando el horizonte',
  titulo: 'Señales de los tiempos finales',
  texto: 'Discerniendo las señales que la Biblia nos presenta como indicadores del fin',
  lista: [
    {
      etiqueta: 'Israel',
      titulo: 'La restauración de Israel',
      texto:
        'El restablecimiento de Israel como nación en 1948 marca un cumplimiento profético significativo. Las Escrituras anunciaron que Israel volvería a su tierra en los últimos días, un evento clave en el calendario profético de Dios.',
    },
    {
      etiqueta: 'Globalización',
      titulo: 'Gobierno mundial y economía global',
      texto:
        'La creciente interconexión global, las tecnologías de vigilancia y los sistemas económicos unificados preparan el escenario para el cumplimiento de profecías sobre un sistema mundial unificado en los últimos tiempos.',
    },
    {
      etiqueta: 'Apostasía',
      titulo: 'El abandono de la fe',
      texto:
        'La Biblia advierte sobre un gran abandono de la fe verdadera en los últimos días. Observamos el surgimiento de falsas doctrinas, el sincretismo religioso y el alejamiento de las enseñanzas bíblicas fundamentales.',
    },
    {
      etiqueta: 'Catástrofes',
      titulo: 'Desastres naturales e inestabilidad',
      texto:
        'El aumento en la frecuencia e intensidad de guerras, terremotos, pandemias y fenómenos climáticos extremos refleja las señales que Jesús describió como "dolores de parto" previos a su regreso.',
    },
    {
      etiqueta: 'Tecnología',
      titulo: 'Avances tecnológicos sin precedentes',
      texto:
        'Daniel profetizó que en el tiempo del fin "muchos correrán de aquí para allá, y la ciencia se aumentará". Los avances tecnológicos actuales permiten implementar sistemas que antes eran imposibles y que podrían facilitar el control global descrito en Apocalipsis.',
    },
  ],
} as const

export const LLAMADO = {
  titulo: 'Prepárate para su venida',
  texto:
    'El tiempo es breve y el llamado es urgente. Jesús nos advirtió que estuviéramos alerta y vigilantes, preparados para su regreso en cualquier momento.',
  botones: [
    {
      href: 'escatologia.html',
      texto: 'Estudiar la escatología',
    },
    {
      href: 'profecias-cumplidas.html',
      texto: 'Ver profecías cumplidas',
    },
  ],
} as const

export const RECURSOS = {
  etiqueta: 'Biblioteca del vigía',
  titulo: 'Recursos recomendados',
  texto: 'Materiales de estudio confiables para profundizar tu comprensión',
  lista: [
    {
      titulo: 'Entendiendo los tiempos',
      href: 'https://tesoroscristianos.co/wp-content/uploads/2020/07/Aproximacion-al-Apocalisis-Tomo-I.pdf',
      enlace: 'Ver detalles',
    },
    {
      titulo: 'Apocalipsis revelado',
      href: 'https://www.youtube.com/watch?v=25G_GD145qY',
      enlace: 'Ver serie',
    },
    {
      titulo: 'Daniel y los últimos días',
      href: 'https://ia801604.us.archive.org/16/items/ProfeciasDelLibroDeDaniel/01%20-%20Cartilla%20de%20las%20Profecías%20del%20libro%20de%20Daniel.pdf',
      enlace: 'Descargar',
    },
    {
      titulo: 'Comentarios escatológicos',
      href: 'http://www.iglesiareformada.com/Buswell4.pdf',
      enlace: 'Explorar',
    },
    {
      titulo: 'Introducción a la escatología, Ps. Sugel Michelén',
      href: 'https://www.youtube.com/watch?v=r0DdLn3P_8Q',
      enlace: 'Acceder',
    },
  ],
} as const

export const PREGUNTAS = {
  etiqueta: 'Dudas comunes',
  titulo: 'Preguntas frecuentes',
  texto: 'Respuestas a las consultas más comunes sobre el tiempo del fin',
  lista: [
    {
      pregunta: '¿Podemos conocer la fecha exacta del regreso de Cristo?',
      respuesta:
        'No, no podemos conocer la fecha exacta. Jesús mismo dijo en Mateo 24:36: "Pero del día y la hora nadie sabe, ni aun los ángeles de los cielos, sino solo mi Padre". Debemos estar siempre preparados, pues el Señor vendrá como ladrón en la noche. Sin embargo, podemos discernir las señales de los tiempos y reconocer la estación de su venida.',
    },
    {
      pregunta: '¿Qué es el rapto y cuándo ocurrirá?',
      respuesta:
        'El rapto se refiere al evento descrito en 1 Tesalonicenses 4:16-17 cuando los creyentes, tanto vivos como muertos, serán "arrebatados" para encontrarse con Cristo en el aire. Existen diferentes interpretaciones sobre su tiempo: pretribulacional (antes de la gran tribulación), mesotribulacional (a mitad de la tribulación) y postribulacional (después de la tribulación). En nuestros estudios presentamos evidencia bíblica para cada posición y animamos a los creyentes a estudiar las Escrituras con oración.',
    },
    {
      pregunta: '¿Cómo debe afectar el estudio de los tiempos finales nuestra vida diaria?',
      respuesta:
        'El estudio de la escatología debe inspirarnos a vivir con santidad, urgencia evangelística y esperanza. Pedro nos recuerda en 2 Pedro 3:11-12: "Puesto que todas estas cosas han de ser deshechas, ¡cómo no debéis vosotros andar en santa y piadosa manera de vivir, esperando y apresurándoos para la venida del día de Dios!". La expectativa del regreso de Cristo nos motiva a vivir con propósito, pureza y una pasión por alcanzar a los perdidos.',
    },
    {
      pregunta: '¿Qué es el milenio?',
      respuesta:
        'El milenio se refiere al período de mil años mencionado en Apocalipsis 20, durante el cual Cristo reinará sobre la tierra. Existen tres perspectivas principales: el premilenarismo (Cristo regresa antes del milenio literal), el postmilenarismo (Cristo regresa después de un período figurado de predominio cristiano) y el amilenarismo (interpretación simbólica del milenio como el actual reinado espiritual de Cristo). Cada posición tiene base bíblica y debe ser estudiada cuidadosamente.',
    },
    {
      pregunta: '¿Cómo identificar falsas enseñanzas sobre el fin de los tiempos?',
      respuesta:
        'Debemos evaluar toda enseñanza a la luz de la Escritura, como los bereanos (Hechos 17:11). Las falsas enseñanzas a menudo fijan fechas específicas, contradicen las claras enseñanzas bíblicas, se centran en detalles sensacionalistas en lugar de en Cristo, o promueven miedo en lugar de fe. Siempre debemos recordar que el propósito de la profecía bíblica es glorificar a Cristo y preparar a su Iglesia, no satisfacer nuestra curiosidad o generar temor.',
    },
  ],
} as const

export const CIERRE = {
  etiqueta: 'El vigía no calla',
  titulo: 'Mantente vigilante',
  texto:
    'Sigue explorando los estudios del ministerio o encuéntranos en nuestros canales para más enseñanza sobre profecía bíblica.',
  enlaces: [
    {
      href: 'escatologia.html',
      texto: 'Escatología',
    },
    {
      href: 'noticias-fin.html',
      texto: 'Noticias del fin',
    },
    {
      href: 'https://www.facebook.com/profile.php?id=61577956191110',
      texto: 'Facebook',
    },
    {
      href: 'https://www.youtube.com/@lagloriaesdelsenor',
      texto: 'YouTube',
    },
    {
      href: 'https://www.instagram.com/doxa.kyrios777/',
      texto: 'Instagram',
    },
  ],
} as const
