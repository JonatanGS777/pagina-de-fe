/*
 * Lo que la página nueva añade a la vieja. No hay texto doctrinal propio: los versículos son Reina-Valera 1960
 * copiados de Bible Gateway (18 de diciembre de 2026).
 */
import type { Pasaje } from '../rvr1960'

export { DERECHOS_RVR1960 } from '../rvr1960'

/**
 * Citas del texto que se abren al tocarlas. La clave es la cita tal como aparece en la página: «7:17-27» y
 * «9:24-27» están escritas sin el nombre del libro porque el texto ya habla de Daniel.
 */
export const VERSICULOS: Record<string, Pasaje> = {
  'Génesis 3:15': {
    cita: 'Génesis 3:15',
    versos: [
      {
        n: 15,
        texto:
          'Y pondré enemistad entre ti y la mujer, y entre tu simiente y la simiente suya; esta te herirá en la cabeza, y tú le herirás en el calcañar.',
      },
    ],
  },
  'Génesis 12:3': {
    cita: 'Génesis 12:3',
    versos: [
      {
        n: 3,
        texto:
          'Bendeciré a los que te bendijeren, y a los que te maldijeren maldeciré; y serán benditas en ti todas las familias de la tierra.',
      },
    ],
  },
  'Génesis 49:10': {
    cita: 'Génesis 49:10',
    versos: [
      {
        n: 10,
        texto:
          'No será quitado el cetro de Judá,\nNi el legislador de entre sus pies,\nHasta que venga Siloh;\nY a él se congregarán los pueblos.',
      },
    ],
  },
  '2 Samuel 7:12-16': {
    cita: '2 Samuel 7:12-16',
    versos: [
      {
        n: 12,
        texto:
          'Y cuando tus días sean cumplidos, y duermas con tus padres, yo levantaré después de ti a uno de tu linaje, el cual procederá de tus entrañas, y afirmaré su reino.',
      },
      { n: 13, texto: 'Él edificará casa a mi nombre, y yo afirmaré para siempre el trono de su reino.' },
      {
        n: 14,
        texto:
          'Yo le seré a él padre, y él me será a mí hijo. Y si él hiciere mal, yo le castigaré con vara de hombres, y con azotes de hijos de hombres;',
      },
      {
        n: 15,
        texto: 'pero mi misericordia no se apartará de él como la aparté de Saúl, al cual quité de delante de ti.',
      },
      {
        n: 16,
        texto:
          'Y será afirmada tu casa y tu reino para siempre delante de tu rostro, y tu trono será estable eternamente.',
      },
    ],
  },
  'Miqueas 5:2': {
    cita: 'Miqueas 5:2',
    versos: [
      {
        n: 2,
        texto:
          'Pero tú, Belén Efrata, pequeña para estar entre las familias de Judá, de ti me saldrá el que será Señor en Israel; y sus salidas son desde el principio, desde los días de la eternidad.',
      },
    ],
  },
  'Isaías 53': {
    cita: 'Isaías 53',
    versos: [
      { n: 1, texto: '¿Quién ha creído a nuestro anuncio? ¿y sobre quién se ha manifestado el brazo de Jehová?' },
      {
        n: 2,
        texto:
          'Subirá cual renuevo delante de él, y como raíz de tierra seca; no hay parecer en él, ni hermosura; le veremos, mas sin atractivo para que le deseemos.',
      },
      {
        n: 3,
        texto:
          'Despreciado y desechado entre los hombres, varón de dolores, experimentado en quebranto; y como que escondimos de él el rostro, fue menospreciado, y no lo estimamos.',
      },
      {
        n: 4,
        texto:
          'Ciertamente llevó él nuestras enfermedades, y sufrió nuestros dolores; y nosotros le tuvimos por azotado, por herido de Dios y abatido.',
      },
      {
        n: 5,
        texto:
          'Mas él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados.',
      },
      {
        n: 6,
        texto:
          'Todos nosotros nos descarriamos como ovejas, cada cual se apartó por su camino; mas Jehová cargó en él el pecado de todos nosotros.',
      },
      {
        n: 7,
        texto:
          'Angustiado él, y afligido, no abrió su boca; como cordero fue llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió su boca.',
      },
      {
        n: 8,
        texto:
          'Por cárcel y por juicio fue quitado; y su generación, ¿quién la contará? Porque fue cortado de la tierra de los vivientes, y por la rebelión de mi pueblo fue herido.',
      },
      {
        n: 9,
        texto:
          'Y se dispuso con los impíos su sepultura, mas con los ricos fue en su muerte; aunque nunca hizo maldad, ni hubo engaño en su boca.',
      },
      {
        n: 10,
        texto:
          'Con todo eso, Jehová quiso quebrantarlo, sujetándole a padecimiento. Cuando haya puesto su vida en expiación por el pecado, verá linaje, vivirá por largos días, y la voluntad de Jehová será en su mano prosperada.',
      },
      {
        n: 11,
        texto:
          'Verá el fruto de la aflicción de su alma, y quedará satisfecho; por su conocimiento justificará mi siervo justo a muchos, y llevará las iniquidades de ellos.',
      },
      {
        n: 12,
        texto:
          'Por tanto, yo le daré parte con los grandes, y con los fuertes repartirá despojos; por cuanto derramó su vida hasta la muerte, y fue contado con los pecadores, habiendo él llevado el pecado de muchos, y orado por los transgresores.',
      },
    ],
  },
  'Salmo 16:10': {
    cita: 'Salmo 16:10',
    versos: [{ n: 10, texto: 'Porque no dejarás mi alma en el Seol,\nNi permitirás que tu santo vea corrupción.' }],
  },
  'Daniel 7:13-14': {
    cita: 'Daniel 7:13-14',
    versos: [
      {
        n: 13,
        texto:
          'Miraba yo en la visión de la noche, y he aquí con las nubes del cielo venía uno como un hijo de hombre, que vino hasta el Anciano de días, y le hicieron acercarse delante de él.',
      },
      {
        n: 14,
        texto:
          'Y le fue dado dominio, gloria y reino, para que todos los pueblos, naciones y lenguas le sirvieran; su dominio es dominio eterno, que nunca pasará, y su reino uno que no será destruido.',
      },
    ],
  },
  '7:17-27': {
    cita: 'Daniel 7:17-27',
    versos: [
      { n: 17, texto: 'Estas cuatro grandes bestias son cuatro reyes que se levantarán en la tierra.' },
      {
        n: 18,
        texto:
          'Después recibirán el reino los santos del Altísimo, y poseerán el reino hasta el siglo, eternamente y para siempre.',
      },
      {
        n: 19,
        texto:
          'Entonces tuve deseo de saber la verdad acerca de la cuarta bestia, que era tan diferente de todas las otras, espantosa en gran manera, que tenía dientes de hierro y uñas de bronce, que devoraba y desmenuzaba, y las sobras hollaba con sus pies;',
      },
      {
        n: 20,
        texto:
          'asimismo acerca de los diez cuernos que tenía en su cabeza, y del otro que le había salido, delante del cual habían caído tres; y este mismo cuerno tenía ojos, y boca que hablaba grandes cosas, y parecía más grande que sus compañeros.',
      },
      { n: 21, texto: 'Y veía yo que este cuerno hacía guerra contra los santos, y los vencía,' },
      {
        n: 22,
        texto:
          'hasta que vino el Anciano de días, y se dio el juicio a los santos del Altísimo; y llegó el tiempo, y los santos recibieron el reino.',
      },
      {
        n: 23,
        texto:
          'Dijo así: La cuarta bestia será un cuarto reino en la tierra, el cual será diferente de todos los otros reinos, y a toda la tierra devorará, trillará y despedazará.',
      },
      {
        n: 24,
        texto:
          'Y los diez cuernos significan que de aquel reino se levantarán diez reyes; y tras ellos se levantará otro, el cual será diferente de los primeros, y a tres reyes derribará.',
      },
      {
        n: 25,
        texto:
          'Y hablará palabras contra el Altísimo, y a los santos del Altísimo quebrantará, y pensará en cambiar los tiempos y la ley; y serán entregados en su mano hasta tiempo, y tiempos, y medio tiempo.',
      },
      {
        n: 26,
        texto: 'Pero se sentará el Juez, y le quitarán su dominio para que sea destruido y arruinado hasta el fin,',
      },
      {
        n: 27,
        texto:
          'y que el reino, y el dominio y la majestad de los reinos debajo de todo el cielo, sea dado al pueblo de los santos del Altísimo, cuyo reino es reino eterno, y todos los dominios le servirán y obedecerán.',
      },
    ],
  },
  'Apocalipsis 17:7-18': {
    cita: 'Apocalipsis 17:7-18',
    versos: [
      {
        n: 7,
        texto:
          'Y el ángel me dijo: ¿Por qué te asombras? Yo te diré el misterio de la mujer, y de la bestia que la trae, la cual tiene las siete cabezas y los diez cuernos.',
      },
      {
        n: 8,
        texto:
          'La bestia que has visto, era, y no es; y está para subir del abismo e ir a perdición; y los moradores de la tierra, aquellos cuyos nombres no están escritos desde la fundación del mundo en el libro de la vida, se asombrarán viendo la bestia que era y no es, y será.',
      },
      {
        n: 9,
        texto:
          'Esto, para la mente que tenga sabiduría: Las siete cabezas son siete montes, sobre los cuales se sienta la mujer,',
      },
      {
        n: 10,
        texto:
          'y son siete reyes. Cinco de ellos han caído; uno es, y el otro aún no ha venido; y cuando venga, es necesario que dure breve tiempo.',
      },
      {
        n: 11,
        texto: 'La bestia que era, y no es, es también el octavo; y es de entre los siete, y va a la perdición.',
      },
      {
        n: 12,
        texto:
          'Y los diez cuernos que has visto, son diez reyes, que aún no han recibido reino; pero por una hora recibirán autoridad como reyes juntamente con la bestia.',
      },
      { n: 13, texto: 'Estos tienen un mismo propósito, y entregarán su poder y su autoridad a la bestia.' },
      {
        n: 14,
        texto:
          'Pelearán contra el Cordero, y el Cordero los vencerá, porque él es Señor de señores y Rey de reyes; y los que están con él son llamados y elegidos y fieles.',
      },
      {
        n: 15,
        texto:
          'Me dijo también: Las aguas que has visto donde la ramera se sienta, son pueblos, muchedumbres, naciones y lenguas.',
      },
      {
        n: 16,
        texto:
          'Y los diez cuernos que viste en la bestia, estos aborrecerán a la ramera, y la dejarán desolada y desnuda; y devorarán sus carnes, y la quemarán con fuego;',
      },
      {
        n: 17,
        texto:
          'porque Dios ha puesto en sus corazones el ejecutar lo que él quiso: ponerse de acuerdo, y dar su reino a la bestia, hasta que se cumplan las palabras de Dios.',
      },
      { n: 18, texto: 'Y la mujer que has visto es la gran ciudad que reina sobre los reyes de la tierra.' },
    ],
  },
  'Mateo 24:15': {
    cita: 'Mateo 24:15',
    versos: [
      {
        n: 15,
        texto:
          'Por tanto, cuando veáis en el lugar santo la abominación desoladora de que habló el profeta Daniel (el que lee, entienda),',
      },
    ],
  },
  '9:24-27': {
    cita: 'Daniel 9:24-27',
    versos: [
      {
        n: 24,
        texto:
          'Setenta semanas están determinadas sobre tu pueblo y sobre tu santa ciudad, para terminar la prevaricación, y poner fin al pecado, y expiar la iniquidad, para traer la justicia perdurable, y sellar la visión y la profecía, y ungir al Santo de los santos.',
      },
      {
        n: 25,
        texto:
          'Sabe, pues, y entiende, que desde la salida de la orden para restaurar y edificar a Jerusalén hasta el Mesías Príncipe, habrá siete semanas, y sesenta y dos semanas; se volverá a edificar la plaza y el muro en tiempos angustiosos.',
      },
      {
        n: 26,
        texto:
          'Y después de las sesenta y dos semanas se quitará la vida al Mesías, mas no por sí; y el pueblo de un príncipe que ha de venir destruirá la ciudad y el santuario; y su fin será con inundación, y hasta el fin de la guerra durarán las devastaciones.',
      },
      {
        n: 27,
        texto:
          'Y por otra semana confirmará el pacto con muchos; a la mitad de la semana hará cesar el sacrificio y la ofrenda. Después con la muchedumbre de las abominaciones vendrá el desolador, hasta que venga la consumación, y lo que está determinado se derrame sobre el desolador.',
      },
    ],
  },
  'Juan 5:39': {
    cita: 'Juan 5:39',
    versos: [
      {
        n: 39,
        texto:
          'Escudriñad las Escrituras; porque a vosotros os parece que en ellas tenéis la vida eterna; y ellas son las que dan testimonio de mí;',
      },
    ],
  },
  'Apocalipsis 1:1': {
    cita: 'Apocalipsis 1:1',
    versos: [
      {
        n: 1,
        texto:
          'La revelación de Jesucristo, que Dios le dio, para manifestar a sus siervos las cosas que deben suceder pronto; y la declaró enviándola por medio de su ángel a su siervo Juan,',
      },
    ],
  },
  '1 Corintios 13:12': {
    cita: '1 Corintios 13:12',
    versos: [
      {
        n: 12,
        texto:
          'Ahora vemos por espejo, oscuramente; mas entonces veremos cara a cara. Ahora conozco en parte; pero entonces conoceré como fui conocido.',
      },
    ],
  },
}

/**
 * Tres citas de la página vieja no seguían la Reina-Valera 1960. Por decisión del usuario (18 de diciembre de
 * 2026) se muestran en RVR1960; «antes» guarda el texto viejo para que la prueba confirme que se cambió solo eso.
 */
export const CORRECCIONES_RVR1960: Record<string, { antes: string; ahora: string }> = {
  '2 Pedro 1:20-21': {
    antes:
      'Pero ante todo, entended que ninguna profecía de la Escritura es de interpretación privada, porque nunca la profecía fue traída por voluntad humana, sino que los santos hombres de Dios hablaron siendo inspirados por el Espíritu Santo.',
    ahora:
      'entendiendo primero esto, que ninguna profecía de la Escritura es de interpretación privada, porque nunca la profecía fue traída por voluntad humana, sino que los santos hombres de Dios hablaron siendo inspirados por el Espíritu Santo.',
  },
  '1 Juan 2:28': {
    antes:
      'Y ahora, hijitos, permaneced en él, para que cuando se manifieste, tengamos confianza, y no seamos avergonzados delante de él en su venida.',
    ahora:
      'Y ahora, hijitos, permaneced en él, para que cuando se manifieste, tengamos confianza, para que en su venida no nos alejemos de él avergonzados.',
  },
  '1 Tesalonicenses 4:18': {
    antes: 'Por tanto, consolaos unos a otros con estas palabras.',
    ahora: 'Por tanto, alentaos los unos a los otros con estas palabras.',
  },
}
