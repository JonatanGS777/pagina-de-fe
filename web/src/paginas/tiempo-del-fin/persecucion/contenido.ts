/*
 * Texto de la página vieja (page/Tiempo del Fin/analisisescatologico/persecusion.html), copiado sin cambios por un
 * extractor, y los datos de sus 5 gráficas tal como los tenía el script de Chart.js. Quedan fuera la etiqueta
 * «Análisis escatológico» y el menú interno. Rayas, el emoji de la ONU y los versículos en RVR1960 se aplican al mostrar.
 */

export const PORTADA = {
  titulo: 'Mapa de mártires',
  subtitulo: 'Análisis global de la persecución cristiana contemporánea',
  cifras: [
    {
      numero: '360 millones',
      etiqueta: 'Cristianos perseguidos',
      nota: '(en todo el mundo)',
    },
    {
      numero: '4.476',
      etiqueta: 'Asesinados por su fe',
      nota: '(en 2024)',
    },
    {
      numero: '7.679',
      etiqueta: 'Iglesias atacadas',
      nota: '(en 2024)',
    },
    {
      numero: '278.000',
      etiqueta: 'Desplazados',
      nota: '(278 mil personas)',
    },
  ],
}

export const SECCIONES = [
  {
    titulo: 'Análisis global',
    subtitulo: 'Una crisis silenciosa que afecta a 1 de cada 7 cristianos en el mundo',
    graficas: [
      {
        titulo: 'Distribución regional',
        id: 'regionalChart',
      },
      {
        titulo: 'Estadísticas críticas 2024',
        id: 'persecutionStats',
      },
    ],
    tarjetas: [],
    cita: null,
  },
  {
    titulo: 'Zonas críticas',
    subtitulo: 'Las regiones más peligrosas para los cristianos en 2025',
    graficas: [],
    tarjetas: [
      {
        titulo: 'Oriente Medio',
        paises: 'Irak, Siria, Irán, Arabia Saudita',
        texto:
          'La región cuna del cristianismo se ha convertido en una de las más hostiles. En Irak, la población cristiana se redujo de 1,5 millones a 250.000 tras los ataques de ISIS.',
      },
      {
        titulo: 'Asia',
        paises: 'Corea del Norte, China, India, Pakistán',
        texto:
          'Corea del Norte encabeza la lista de los países más peligrosos para los cristianos. En China, entre 70 y 100 millones de cristianos viven bajo la creciente represión del régimen comunista.',
      },
      {
        titulo: 'África',
        paises: 'Nigeria, Somalia, Eritrea, Sudán',
        texto:
          'Nigeria es considerada "el lugar más peligroso para ser cristiano", con más de 5.000 cristianos asesinados en 2022 por grupos extremistas islámicos.',
      },
      {
        titulo: 'América Latina',
        paises: 'Cuba, Nicaragua, México, Colombia',
        texto:
          'La persecución proviene del crimen organizado, guerrillas y regímenes autoritarios. Cuba y Nicaragua fueron designados recientemente como países de especial preocupación.',
      },
    ],
    cita: null,
  },
  {
    titulo: 'Tipos de persecución',
    subtitulo: 'Las múltiples formas en que se manifiesta la hostilidad hacia los cristianos',
    graficas: [],
    tarjetas: [
      {
        titulo: 'Persecución estatal',
        texto: 'Ejecutada por gobiernos a través de leyes restrictivas, vigilancia e intimidación oficial',
      },
      {
        titulo: 'Persecución social',
        texto: 'Hostilidad de la sociedad civil, familias y comunidades locales',
      },
      {
        titulo: 'Persecución religiosa',
        texto: 'Agresiones por fanatismo religioso de grupos extremistas',
      },
      {
        titulo: 'Persecución económica',
        texto: 'Privación de medios de sustento y oportunidades materiales',
      },
    ],
    cita: null,
  },
  {
    titulo: 'Análisis de datos',
    subtitulo: 'Causas estructurales y países de especial preocupación',
    graficas: [
      {
        titulo: 'Causas estructurales',
        id: 'causesChart',
      },
      {
        titulo: 'Países de especial preocupación (USCIRF)',
        id: 'cpcChart',
      },
      {
        titulo: 'Crecimiento de la iglesia bajo persecución',
        id: 'growthChart',
      },
    ],
    tarjetas: [],
    cita: {
      texto:
        'Si el mundo os odia, sabed que a mí me ha odiado antes que a vosotros... En el mundo tendréis aflicción, pero confiad, yo he vencido al mundo',
      autor: 'Jesús — Juan 15:18 y 16:33',
    },
  },
  {
    titulo: 'Respuesta global',
    subtitulo: 'Cómo responde la comunidad internacional a esta crisis',
    graficas: [],
    tarjetas: [
      {
        titulo: 'Naciones Unidas',
        texto:
          'Marcos legales internacionales, relatores especiales sobre libertad religiosa y resoluciones que condenan las violaciones.',
      },
      {
        titulo: 'Gobiernos',
        texto: 'Sanciones diplomáticas, designación de países de especial preocupación y coaliciones internacionales.',
      },
      {
        titulo: 'ONG',
        texto: 'Documentación de casos, asistencia directa a víctimas y campañas de concienciación global.',
      },
      {
        titulo: 'Iglesias',
        texto: 'Solidaridad ecuménica, días de oración internacional y apoyo material a comunidades perseguidas.',
      },
    ],
    cita: {
      texto: 'No temas en nada lo que vas a padecer... Sé fiel hasta la muerte, y yo te daré la corona de la vida',
      autor: 'Apocalipsis 2:10',
    },
  },
]

export const CIERRE = {
  titulo: 'Mapa de mártires 2025',
  texto:
    'Basado en investigación de Open Doors, USCIRF, Pew Research Center, Human Rights Watch y fuentes académicas. "Acuérdense de los presos, como si ustedes estuvieran presos con ellos, y de los maltratados, como si ustedes mismos sufrieran" — Hebreos 13:3',
}

export const GRAFICAS = {
  regionalChart: {
    tipo: 'doughnut',
    etiquetas: [
      'Asia (2 de cada 5)',
      'África (1 de cada 5)',
      'Oriente Medio',
      'América Latina (1 de cada 16)',
      'Otras regiones',
    ],
    series: [
      {
        nombre: null,
        valores: [40, 20, 25, 6, 9],
      },
    ],
  },
  persecutionStats: {
    tipo: 'bar',
    etiquetas: ['Asesinados', 'Iglesias atacadas', 'Prisioneros', 'Desplazados (miles)'],
    series: [
      {
        nombre: '2024',
        valores: [4476, 7679, 4744, 278],
      },
    ],
  },
  causesChart: {
    tipo: 'radar',
    etiquetas: ['Autoritarismo', 'Islamismo radical', 'Nacionalismo', 'Factores culturales', 'Extremismo'],
    series: [
      {
        nombre: 'Nivel de impacto',
        valores: [85, 78, 65, 55, 45],
      },
    ],
  },
  cpcChart: {
    tipo: 'bar',
    etiquetas: [
      'Corea del Norte',
      'Arabia Saudita',
      'Eritrea',
      'Irán',
      'China',
      'Pakistán',
      'Nigeria',
      'India',
      'Cuba',
      'Nicaragua',
    ],
    series: [
      {
        nombre: 'Nivel de persecución',
        valores: [94, 89, 87, 85, 83, 82, 80, 78, 65, 62],
      },
    ],
  },
  growthChart: {
    tipo: 'line',
    etiquetas: ['2010', '2015', '2018', '2020', '2022', '2024'],
    series: [
      {
        nombre: 'Irán (millones)',
        valores: [0.3, 0.8, 1.2, 1.8, 2.5, 3.2],
      },
      {
        nombre: 'China (millones)',
        valores: [60, 68, 75, 82, 90, 100],
      },
    ],
  },
}
