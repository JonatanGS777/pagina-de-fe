// Los seis principios de «Nuestras enseñanzas», con el texto de la página.

export interface Versiculo {
  texto: string
  cita: string
}

export interface Principio {
  titulo: string
  /** Nombre corto para la piedra de la casa. */
  piedra: string
  texto: string
  versiculos: [Versiculo, Versiculo]
}

/** De abajo arriba: la primera hilada sobre la roca, la última es la gloria de Dios. */
export const PRINCIPIOS: Principio[] = [
  {
    titulo: 'La gloria es del Señor',
    piedra: 'La gloria',
    texto:
      'Reconocemos que toda gloria, honor y alabanza pertenecen exclusivamente a Dios. No buscamos reconocimiento propio, sino que en todo lo que hacemos procuramos magnificar Su nombre. La verdadera adoración consiste en dar a Dios la gloria que le corresponde, reconociendo Su majestad, poder y señorío sobre toda la creación.',
    versiculos: [
      {
        texto:
          'Tuya es, oh Jehová, la magnificencia y el poder, la gloria, la victoria y el honor; porque todas las cosas que están en los cielos y en la tierra son tuyas. Tuyo, oh Jehová, es el reino, y tú eres excelso sobre todos.',
        cita: '1 Crónicas 29:11',
      },
      {
        texto:
          '¿Quién es este Rey de gloria? Jehová el fuerte y valiente, Jehová el poderoso en batalla... Jehová de los ejércitos, Él es el Rey de la gloria.',
        cita: 'Salmos 24:8-10',
      },
    ],
  },
  {
    titulo: 'La revelación viene del Espíritu Santo',
    piedra: 'La revelación',
    texto:
      'Creemos firmemente que es el Espíritu Santo quien ilumina nuestro entendimiento para comprender las Escrituras. Sin Su guía, las verdades profundas de Dios permanecerían ocultas para nosotros. Dependemos completamente de Su dirección para interpretar correctamente la Palabra y para que Su verdad sea revelada en nuestros corazones, transformando nuestras vidas conforme a la voluntad de Dios.',
    versiculos: [
      {
        texto:
          'Pero cuando venga el Espíritu de verdad, él os guiará a toda la verdad; porque no hablará por su propia cuenta, sino que hablará todo lo que oyere, y os hará saber las cosas que habrán de venir.',
        cita: 'Juan 16:13',
      },
      {
        texto:
          'Pero Dios nos las reveló a nosotros por el Espíritu; porque el Espíritu todo lo escudriña, aun lo profundo de Dios.',
        cita: '1 Corintios 2:10-11',
      },
    ],
  },
  {
    titulo: 'La Palabra de Dios está por encima de todo',
    piedra: 'La Palabra',
    texto:
      'Sostenemos que las Sagradas Escrituras son la autoridad suprema en materia de fe y conducta. Ninguna tradición, enseñanza humana o experiencia personal está por encima de lo que Dios ha revelado en Su Palabra. La Biblia, inspirada por Dios, es infalible y completa, proporcionándonos todo lo necesario para conocer a Dios y cumplir Su propósito en nuestras vidas.',
    versiculos: [
      {
        texto:
          'Me postraré hacia tu santo templo, y alabaré tu nombre por tu misericordia y tu fidelidad; porque has engrandecido tu nombre, y tu palabra sobre todas las cosas.',
        cita: 'Salmos 138:2',
      },
      { texto: 'El cielo y la tierra pasarán, pero mis palabras no pasarán.', cita: 'Mateo 24:35' },
    ],
  },
  {
    titulo: 'Creemos en el Padre, Hijo y Espíritu Santo',
    piedra: 'La Trinidad',
    texto:
      'Confesamos nuestra fe en el Dios trino, un solo Dios manifestado en tres personas: Padre, Hijo y Espíritu Santo. Creemos en Dios Padre, creador de todas las cosas; en Jesucristo, Su único Hijo, nuestro Salvador, que murió por nuestros pecados y resucitó; y en el Espíritu Santo, que mora en los creyentes, capacitándonos para vivir vidas santas y dar testimonio del evangelio.',
    versiculos: [
      {
        texto:
          'Por tanto, id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo.',
        cita: 'Mateo 28:19',
      },
      {
        texto:
          'La gracia del Señor Jesucristo, el amor de Dios, y la comunión del Espíritu Santo sean con todos vosotros. Amén.',
        cita: '2 Corintios 13:14',
      },
    ],
  },
  {
    titulo: 'Somos siervos del Señor',
    piedra: 'El servicio',
    texto:
      'Nos reconocemos como humildes siervos del Señor, llamados a servirle con toda diligencia y fidelidad. No somos dueños de nuestras vidas; hemos sido comprados por precio y pertenecemos a Cristo. Nuestro mayor privilegio es servirle, obedeciendo Su Palabra y cumpliendo la misión que nos ha encomendado con un corazón dispuesto y agradecido.',
    versiculos: [
      {
        texto: 'En lo que requiere diligencia, no perezosos; fervientes en espíritu, sirviendo al Señor.',
        cita: 'Romanos 12:11',
      },
      {
        texto:
          'Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres; sabiendo que del Señor recibiréis la recompensa de la herencia, porque a Cristo el Señor servís.',
        cita: 'Colosenses 3:23-24',
      },
    ],
  },
  {
    titulo: 'Esta página solo busca glorificar a Dios',
    piedra: 'Solo a Dios',
    texto:
      'El propósito principal de este ministerio y todo su contenido es glorificar a Dios. No buscamos fama, reconocimiento o beneficio personal, sino que nuestro deseo es que a través de estas enseñanzas, las personas conozcan más profundamente a Cristo y sean edificadas en su fe. Todo lo que hacemos tiene como objetivo único exaltar el nombre de nuestro Señor.',
    versiculos: [
      {
        texto: 'Si, pues, coméis o bebéis, o hacéis otra cosa, hacedlo todo para la gloria de Dios.',
        cita: '1 Corintios 10:31',
      },
      {
        texto:
          'Si alguno habla, hable conforme a las palabras de Dios; si alguno ministra, ministre conforme al poder que Dios da, para que en todo sea Dios glorificado por Jesucristo.',
        cita: '1 Pedro 4:11',
      },
    ],
  },
]
