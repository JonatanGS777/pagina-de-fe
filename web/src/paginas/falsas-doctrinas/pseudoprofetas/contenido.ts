/*
 * Texto de la página Pseudoprofetas, copiado tal cual de la página original
 * (page/Falsas Doctrinas/pseudoprofetas.html), sin añadir ni cambiar nada.
 * Solo se quitó el rótulo del diseño viejo («Galería de retratos falsos»).
 */

export const PORTADA = {
  titulo: 'Pseudoprofetas a lo largo de la historia',
  intro:
    'Un análisis histórico y bíblico de quienes se han proclamado mesías o profetas, pero cuyos mensajes contradicen las enseñanzas cristianas fundamentales.',
}

export const BIBLIA = {
  titulo: '¿Qué dice la Biblia sobre los falsos profetas?',
  intro:
    'La Escritura nos advierte claramente acerca de aquellos que se presentarán como portadores de la verdad divina pero cuyo mensaje conduce al error.',
  pasos: [
    {
      etapa: 'Antiguo Testamento',
      titulo: 'Las advertencias de Moisés',
      texto:
        'En Deuteronomio 13:1-5, Moisés advirtió al pueblo sobre profetas que realizarían señales y prodigios pero incitarían a seguir a otros dioses. La prueba definitiva era si su mensaje conducía a apartarse del Dios verdadero.',
    },
    {
      etapa: 'Profetas mayores',
      titulo: 'Conflictos con falsos profetas',
      texto:
        'Jeremías enfrentó a numerosos profetas que proclamaban paz cuando venía juicio (Jeremías 23:16-17). Ezequiel también condenó a aquellos que profetizaban "de su propio corazón" (Ezequiel 13:2-3).',
    },
    {
      etapa: 'Jesús',
      titulo: 'La advertencia de Cristo',
      texto:
        '"Guardaos de los falsos profetas, que vienen a vosotros con vestidos de ovejas, pero por dentro son lobos rapaces" (Mateo 7:15). Jesús también predijo que muchos falsos cristos y falsos profetas surgirían y realizarían grandes señales (Mateo 24:24).',
    },
    {
      etapa: 'Epístolas',
      titulo: 'Advertencias apostólicas',
      texto:
        'Pablo advirtió sobre "lobos rapaces" que no perdonarían al rebaño (Hechos 20:29-30). Pedro y Juan advirtieron sobre falsos maestros que introducirían "herejías destructoras" (2 Pedro 2:1) y cómo poner a prueba los espíritus (1 Juan 4:1).',
    },
    {
      etapa: 'Apocalipsis',
      titulo: 'El fin de los tiempos',
      texto:
        'Juan advierte sobre el falso profeta que realizará grandes señales para engañar a los habitantes de la tierra (Apocalipsis 13:13-14), presentando esta figura como parte del triunvirato satánico.',
    },
  ],
}

/** Los seis retratos; la foto está en /page/Falsas Doctrinas/images/{id}.webp */
export const HISTORICOS = {
  titulo: 'Pseudoprofetas históricos',
  intro:
    'A lo largo de la historia, numerosos individuos han proclamado ser mesías o profetas divinos y han desviado a muchos de la verdadera fe.',
  retratos: [
    {
      id: 'simon-el-mago',
      epoca: 'Antigüedad',
      nombre: 'Simón el Mago',
      alt: 'Simón el Mago',
      fecha: 'Siglo I',
      lugar: 'Samaria',
      texto:
        'Mencionado en Hechos 8, se proclamaba como "la gran potencia de Dios". Intentó comprar el poder del Espíritu Santo, dando origen al término "simonía" para la compra de oficios eclesiásticos.',
      url: 'https://www.gotquestions.org/Espanol/Simon-el-Mago.html',
    },
    {
      id: 'montano',
      epoca: 'Medieval',
      nombre: 'Montano',
      alt: 'Montano',
      fecha: 'Siglo II',
      lugar: 'Frigia',
      texto:
        'Fundador del montanismo, afirmaba ser el "Paráclito" prometido por Jesús. Junto con sus profetisas Priscila y Maximila, predicaba un ascetismo extremo y anunciaba el inminente fin del mundo.',
      url: 'https://www.mercaba.org/Rialp/M/montano_y_montanismo.htm',
    },
    {
      id: 'joseph-smith',
      epoca: 'Moderno',
      nombre: 'Joseph Smith',
      alt: 'Joseph Smith',
      fecha: '1805-1844',
      lugar: 'Estados Unidos',
      texto:
        'Fundador del mormonismo, afirmaba haber recibido revelaciones divinas y traducido el Libro de Mormón de planchas de oro. Sus enseñanzas sobre Dios y la salvación contradicen doctrinas cristianas fundamentales.',
      url: 'https://www.bbc.com/mundo/articles/c88yz4g1n28o',
    },
    {
      id: 'sun-myung-moon',
      epoca: 'Contemporáneo',
      nombre: 'Sun Myung Moon',
      alt: 'Sun Myung Moon',
      fecha: '1920-2012',
      lugar: 'Corea',
      texto:
        'Fundador de la Iglesia de la Unificación, se proclamó como el "Señor del Segundo Advenimiento". Enseñaba que Cristo no completó su misión y que él había venido a finalizar la obra de redención.',
      url: 'https://www.abc.es/20120922/sociedad/abci-secta-moon-unificacion-201209191713.html',
    },
    {
      id: 'jose-luis-miranda',
      epoca: 'Contemporáneo',
      nombre: 'José Luis de Jesús Miranda',
      alt: 'José Luis de Jesús Miranda',
      fecha: '1946-2013',
      lugar: 'Puerto Rico',
      texto:
        'Fundador de Creciendo en Gracia, se proclamó primero como el apóstol Pablo reencarnado, luego como Jesucristo y finalmente como el Anticristo. Enseñaba que el pecado no existía para sus seguidores.',
      url: 'https://www.eltiempo.com/cultura/gente/jose-luis-de-jesus-miranda-historia-del-anticristo-de-creciendo-en-gracia-756874',
    },
    {
      id: 'david-koresh',
      epoca: 'Contemporáneo',
      nombre: 'David Koresh',
      alt: 'David Koresh',
      fecha: '1959-1993',
      lugar: 'Estados Unidos',
      texto:
        'Líder de los Davidianos en Waco, Texas, se proclamó como el "Cordero de Dios" capaz de abrir los siete sellos del Apocalipsis. Su interpretación apocalíptica culminó en un trágico asedio en 1993.',
      url: 'https://www.perfil.com/noticias/sociedad/apocalipsis-pedofilia-y-un-haren-quien-fue-david-koresh-el-pastor-que-provoco-la-masacre-de-waco.phtml',
    },
  ],
}

/** grave: la página vieja marcaba esa consecuencia en rojo («severe»). */
export const OTROS = {
  titulo: 'Otros falsos maestros',
  intro: 'Tabla comparativa de otros líderes religiosos que han promovido enseñanzas contrarias a la fe cristiana.',
  maestros: [
    {
      nombre: 'Jim Jones',
      periodo: '1931-1978',
      movimiento: 'Templo del Pueblo',
      puntos: [
        'Se proclamó como encarnación de Cristo',
        'Mezcla de socialismo, comunismo y cristianismo',
        'Doctrina del "suicidio revolucionario"',
      ],
      consecuencia: 'Suicidio masivo de 909 personas en Jonestown, Guyana',
      grave: true,
      url: 'https://www.bbc.com/mundo/noticias-46174209',
    },
    {
      nombre: 'Charles Taze Russell',
      periodo: '1852-1916',
      movimiento: 'Testigos de Jehová',
      puntos: [
        'Negación de la Trinidad',
        'Negación de la deidad de Cristo',
        'Numerosas predicciones fallidas del fin del mundo',
        'Traducción alterada de las Escrituras',
      ],
      consecuencia: 'Millones de seguidores actuales con doctrina tergiversada',
      grave: false,
      url: 'https://www.coalicionporelevangelio.org/articulo/falsos-maestros-charles-taze-russell//',
    },
    {
      nombre: 'Ellen G. White',
      periodo: '1827-1915',
      movimiento: 'Adventistas del Séptimo Día',
      puntos: [
        'Afirmaciones de visiones y revelaciones divinas',
        'Observancia sabática como necesaria para la salvación',
        'Doctrina del "sueño del alma" (no hay consciencia inmediata después de la muerte)',
        'Teología de la "investigación del juicio"',
      ],
      consecuencia: 'Sus escritos equiparados a las Escrituras por muchos seguidores',
      grave: false,
      url: 'https://www.gotquestions.org/espanol/Ellen-G-White.html',
    },
    {
      nombre: 'L. Ron Hubbard',
      periodo: '1911-1986',
      movimiento: 'Cienciología',
      puntos: [
        'Concepto del "thetán" en lugar del alma',
        'Teoría de los "engramas" como fuente de problemas',
        'Doctrina de Xenu y alienígenas',
        'Técnicas de "auditing" como camino a la salvación',
      ],
      consecuencia: 'Organización coercitiva con millones en activos y acusaciones de abuso',
      grave: false,
      url: 'https://www.gq.com.mx/estilo-de-vida/articulo/que-es-la-cienciologia-y-por-que-nunca-deberias-formar-parte-de-esa-religion',
    },
    {
      nombre: 'Marshall Applewhite',
      periodo: '1931-1997',
      movimiento: "Heaven's Gate",
      puntos: [
        'Mezcla de cristianismo con ufología',
        'Creencia en "subir de nivel" a través del suicidio',
        'Afirmación de ser la encarnación de Jesús',
        'Doctrina de que los cuerpos son "vehículos" desechables',
      ],
      consecuencia: 'Suicidio masivo de 39 miembros en 1997',
      grave: true,
      url: 'https://www.revistaquestaodeciencia.com.br/espanol/2019/03/22/supercheria-religion-y-supresion-de-la-libertad',
    },
    {
      nombre: 'Sathya Sai Baba',
      periodo: '1926-2011',
      movimiento: 'Organización Sathya Sai',
      puntos: [
        'Afirmación de ser encarnación divina de Shiva',
        'Mezcla sincrética de todas las religiones',
        'Supuesta realización de milagros (desacreditados)',
        'Doctrina de ser el avatar de la era',
      ],
      consecuencia: 'Millones de seguidores, gran fortuna acumulada y divinización de un hombre',
      grave: false,
      url: 'https://www.bbc.com/mundo/noticias/2011/04/110424_sai_baba_obituario_rg',
    },
  ],
}

export const ALERTA = {
  titulo: 'Señales de alerta',
  texto:
    'Jesucristo nos advirtió que en los últimos tiempos surgirían falsos profetas capaces de realizar señales y prodigios tan impresionantes que podrían engañar incluso a los escogidos. Es fundamental conocer las características que los identifican para no ser desviados del camino verdadero.',
  boton: 'Aprender a discernir',
}

export const VERSICULO = {
  texto:
    '"Porque se levantarán falsos Cristos, y falsos profetas, y harán grandes señales y prodigios, de tal manera que engañarán, si fuere posible, aun a los escogidos. Ya os lo he dicho antes."',
  cita: 'Mateo 24:24-25',
}

/** icono: el de Font Awesome que tenía la página vieja (se dibuja con Lucide). */
export const DISCERNIR = {
  titulo: 'Cómo discernir a un falso profeta',
  intro:
    'La Biblia nos ofrece criterios claros para identificar a aquellos que pretenden hablar en nombre de Dios pero no son enviados por él.',
  senales: [
    {
      icono: 'fa-book-open',
      titulo: 'Contradicen la Escritura',
      texto:
        'Un verdadero profeta nunca contradirá la Palabra de Dios revelada en las Escrituras. Cualquier mensaje que se oponga a las verdades bíblicas fundamentales debe ser rechazado (Gálatas 1:8-9).',
    },
    {
      icono: 'fa-cross',
      titulo: 'Niegan a Cristo',
      texto:
        'Los falsos profetas a menudo distorsionan la naturaleza y obra de Jesucristo, negando su deidad, humanidad o la suficiencia de su sacrificio expiatorio (1 Juan 4:1-3).',
    },
    {
      icono: 'fa-hand-holding-usd',
      titulo: 'Motivación por ganancias',
      texto:
        'El deseo de enriquecimiento personal es una señal común de falsos maestros. Pedro advirtió sobre aquellos que "por avaricia harán mercadería de vosotros con palabras fingidas" (2 Pedro 2:3).',
    },
    {
      icono: 'fa-users',
      titulo: 'Culto a la personalidad',
      texto:
        'Los falsos profetas frecuentemente centran la atención en sí mismos en lugar de en Cristo, cultivando seguidores personales y exigiendo lealtad absoluta (Hechos 20:30).',
    },
    {
      icono: 'fa-unlock-alt',
      titulo: 'Conocimiento secreto',
      texto:
        'La afirmación de poseer revelaciones exclusivas o conocimiento secreto no disponible para otros creyentes es una característica común de los falsos maestros (Colosenses 2:18).',
    },
    {
      icono: 'fa-seedling',
      titulo: 'Frutos espirituales',
      texto:
        'Jesús enseñó que podríamos reconocer a los falsos profetas por sus frutos (Mateo 7:15-20). Sus vidas y ministerios carecen del fruto del Espíritu y revelan motivaciones carnales.',
    },
  ],
}

export const LEER_MAS = 'Leer más'
