// Contenido placeholder — sustituir por contenido real
import type { StorySection, Chapter, GalleryPhoto, Song, Note } from '../types';

export const STORY_SECTIONS: StorySection[] = [
  {
    id: 'instagram',
    title: 'Instagram',
    description: 'Aquí fue la primera vez que supe que tú existías.',
    icon: '/icons/instagram.svg',
    route: '/instagram',
    color: '#E1306C',
    isImage: true,
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    description: 'Aquí comenzamos a encajar las cosas y muchas historias, en la buena y en la mala.',
    icon: '/icons/whatsap.png',
    route: '/whatsapp',
    color: '#25D366',
    isImage: true,
  },
  {
    id: 'twitter',
    title: 'Twitter / X',
    description: 'Pensamientos en 280 caracteres.',
    icon: '/icons/twitter.svg',
    route: '/twitter',
    color: '#000000',
    isImage: true,
  },
  {
    id: 'blockblast',
    title: 'Block Blast!',
    description: 'Nuestras partidas y records favoritos.',
    icon: '/icons/blockblast.webp',
    route: '/blockblast',
    color: '#3B82F6',
    isImage: true,
  },

  {
    id: 'musica',
    title: 'Spotify',
    description: 'Nuestras canciones favoritas, dedicaciones y un recuerdo inolvidable en el Wanda con Bad Bunny.',
    icon: '/icons/spofity.webp',
    route: '/musica',
    color: '#1DB954',
    isImage: true,
  },

  {
    id: 'galeria',
    title: 'Galería',
    description: 'Un álbum de recuerdos que nunca olvidaré.',
    icon: '/icons/galeria.png',
    route: '/galeria',
    color: '#8B5CF6',
    isImage: true,
  },
  {
    id: 'notas',
    title: 'Notas',
    description:
      'Aquí donde escribo mini cartas, que te escribía incluso que no llegabas a leer y también compartimos nuestros planes y objetivos como el calendario.',
    icon: '/icons/notas.webp',
    route: '/notas',
    color: '#F59E0B',
    isImage: true,
  },

];

export const SAMPLE_CHAPTER: Chapter = {
  id: 'capitulo-1',
  number: 1,
  title: 'El comienzo',
  description: 'Así fue como todo empezó. Placeholder — añadir contenido real.',
  coverImage: undefined,
  theme: undefined,
  subchapters: [
    {
      id: 'sub-1-1',
      number: '1.1',
      title: 'El primer día',
      content: [
        {
          type: 'text',
          content:
            'Este es un texto de ejemplo para el primer subcapítulo. Aquí irá tu historia real. Recuerda sustituir este contenido por tus palabras y recuerdos.',
        },
        {
          type: 'quote',
          text: '"Las mejores historias son las que nunca planeamos escribir."',
          author: 'Placeholder',
        },
        {
          type: 'question',
          question: '¿Cuál de estos momentos recuerdas mejor?',
          options: ['La primera vez que hablamos', 'El primer encuentro', 'El primer mensaje'],
        },
      ],
    },
    {
      id: 'sub-1-2',
      number: '1.2',
      title: 'Los primeros mensajes',
      content: [
        {
          type: 'text',
          content:
            'Aquí irá el contenido del subcapítulo 1.2. Placeholder — sustituir por historia real.',
        },
        {
          type: 'vote',
          question: '¿Cuándo supiste que algo especial estaba pasando?',
          options: [
            { id: 'a', label: 'Desde el primer mensaje', image: '/icons/whatsap.png' },
            { id: 'b', label: 'Cuando nos vimos por primera vez', image: '/icons/galeria.png' },
            { id: 'c', label: 'Poco a poco', image: '/icons/blockblast.webp' },
          ],
        },
      ],
    },
  ],
};

export const SAMPLE_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-1',
    src: 'https://picsum.photos/seed/historia1/800/600',
    alt: 'Foto placeholder 1',
    date: '2024-01-01',
    caption: 'Placeholder — reemplazar con foto real',
  },
  {
    id: 'photo-2',
    src: 'https://picsum.photos/seed/historia2/800/1000',
    alt: 'Foto placeholder 2',
    date: '2024-02-14',
    caption: 'Placeholder — reemplazar con foto real',
  },
  {
    id: 'photo-3',
    src: 'https://picsum.photos/seed/historia3/800/600',
    alt: 'Foto placeholder 3',
    date: '2024-03-20',
    caption: 'Placeholder — reemplazar con foto real',
  },
  {
    id: 'photo-4',
    src: 'https://picsum.photos/seed/historia4/600/800',
    alt: 'Foto placeholder 4',
    date: '2024-04-10',
    caption: 'Placeholder — reemplazar con foto real',
  },
];

export const SAMPLE_SONGS: Song[] = [
  {
    id: 'song-1',
    title: 'Baile inolvidable',
    artist: 'Bad Bunny',
    coverSrc: '/images/baileinolvidable.jpg',
    date: '9 ene 2025',
    duration: '3:19',
    audioSrc: '/audio/Bad Bunny - BAILE INoLVIDABLE.mp3',
    note: 'Recuerdo inolvidable en el Wanda con Bad Bunny.',
  },
  {
    id: 'song-2',
    title: 'Superestrella',
    artist: 'Aitana',
    coverSrc: '/images/superestrella.jpg',
    date: '30 may 2024',
    duration: '3:02',
    audioSrc: '/audio/Aitana - SUPERESTRELLA.mp3',
    note: 'Una de esas canciones que me recuerda a ti y te la mando.',
  },
  {
    id: 'song-3',
    title: '6 de Febrero',
    artist: 'Aitana',
    coverSrc: '/images/aitana_6_de_febrero-portada.jpg',
    date: '6 may 2025',
    duration: '3:38',
    audioSrc: '/audio/Aitana - 6 De Febreros.mp3',
    note: 'La cancion que me dedicaste',
  },
  {
    id: 'song-4',
    title: 'Mil vidas',
    artist: 'Mora ft. Ryan Castro',
    coverSrc: '/images/milvidas.jpg',
    date: '17 may 2025',
    duration: '3:52',
    audioSrc: '/audio/Mora Ft. Ryan Castro - MIL VIDAS.mp3',
    note: 'Una de esas canciones que nos dedica y que me hace pensar en todo lo que hemos vivido juntos.',
  },
  {
    id: 'song-5',
    title: 'Aurora',
    artist: 'Mora ft. De La Rose',
    coverSrc: '/images/aurora.jpg',
    date: '20 jun 2025',
    duration: '3:29',
    audioSrc: '/audio/Mora Ft. De La Rose - AURORA.mp3',
    note: 'A veces tambien te he dedicado esta canción porque me recuerda a ti y a esos momentos tranquilos que compartimos.',
  },
  {
    id: 'song-dedicate',
    title: 'Dedicame',
    artist: 'Especial para ti',
    coverSrc: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?auto=format&fit=crop&w=500&q=80',
    date: 'Nuestra dedicación',
    duration: 'Especial',
    note: 'Elija la canción que quieras dedicarme o que sientas ahora mismo conmigo y escribe tu dedicatoria aquí si te apetece.',
  },
];

export const SAMPLE_NOTES: Note[] = [
  {
    id: 'note-24-07-26',
    title: 'Carta para Lucía',
    content:
      'Hola luuuchii o amor, más bien a la única persona que diría miles apodos como mi tesoro, mi reina, mi jefa, o sea resumiendo mi todo. Eres una persona muy importante para mí, mi pilar fundamental, una de mis pilares que sostiene mi vida. Sin ti caería en pedazos, como ahora está agrietados por el error que hice.\n\nMe arrepiento muchísimo. Si tuviera una opción para retroceder el tiempo, solo una vez, lo haría para evitar ese momento. Cada día pienso en eso. Conmigo te sientes súper feliz, súper cómodo, súper seguro, hasta que me encanta. Yo sé que no debería haberlo hecho. Me encanta que sepas si estoy bien, mal o rayado, porque contigo me siento muy real.\n\nEstos 5 años me han dado lecciones que no olvidaré. Para mí eres una referencia, una admiración. Me encanta cómo me tratas, tu paciencia infinita, incluso en aquel momento que nos vimos por primera vez y yo contesté mal la pregunta.\n\nSé que estás muy dolida. Sé que mi principal fallo fue la confianza. He destrozado algo importante. Después de todo eso, acabo destrozando también mi sentimiento. Yo estoy muy enamorado. Te rogaría mil veces, incluso me arrodillo. Sé que me dijiste que hablaremos y que no hay nada que hablar.\n\nTengo deseos de hablarte, de contarte todo lo que siento, de decirte que cada día pienso en esos errores que pude evitar. También pienso en el momento en el que me lié con otras personas, y eso me sigue doliendo tanto como a ti. Estoy dispuesto a pagarlo, a estar ahí siempre, a cumplir lo que haga falta. Eres muy importante para mí. Yo quiero cuidarte, estar a tu lado en las malas y en las buenas, y demostrarte que podemos seguir siendo una buena pareja, como nos dijo Hugo y Mert.\n\nPerdóname. Vuelvo a repetir: dame otra oportunidad, una segunda oportunidad, para ti quizá sea una tercera; sé que no es la vencida, pero yo lo seguiría intentando porque te quiero mucho.\n\nPD: no te hagas la dura, porfi.',
    date: '24/7/26',
  },
  {
    id: 'note-4-07-26',
    title: 'Último empujón',
    content:
      'Hola Lucía, tú sabes que no soy de esos chicos que se rinde fácilmente. Repito: por mis huevos, se puede. Lucia, te pido un último empujón. Estamos haciendo bien; más bien tú lo estás haciendo de puta madre. Yo cometí el error, fui estúpido, gilipollas, débil, cobarde. Me gustaría que me dieras la última oportunidad, la tercera es la vencida. De verdad, seré más maduro, no voy a estar más rayado. Te lo prometo.\n\nPor favor, dame otra oportunidad. Te lo suplico de rodilla. Tú y yo sabemos que tenemos una relación diferente, muy bonita y rara. Sé que te he hecho daño y que la confianza está en números rojos. Por favor, intentemos. Te prometo que cambiaré por ti. Lo haré todo por ti, sin que te sientas obligada. Sé que te he decepcionado, que te has sentido tonta por darme otra oportunidad. Pero la tercera vale mucho oro.\n\nQuiero que el mes de julio sea el mejor de nuestras vidas. Yo jamás te mentiría, lo sabes todo. Me conoces perfectamente. Aún más, sé que no puedo vernos separados. De verdad, siento que estamos destinados. Solo tú tienes que intentar; yo me encargo de cambiarme todo, yo lo arreglo, yo haré todo. Tú sólo intenta. Sin ninguna confianza, soy yo el que tiene que pagar todos los errores. Estaré cuidándote. Además me he sentido muy dolido y arrepentido. Te confesé después de cagarla, y espero poder cumplir entre la comunicación, la sinceridad y la confianza.\n\nLucía, porfa, dame otra oportunidad. Piénsalo bien, te quiero mucho. Yo quiero hacerlo bien. De verdad, jamás te oculto nada. Lo siento de verdad. Da-me otra oportunidad.',
    date: '4/7/26',
  },
  {
    id: 'note-30-06-26',
    title: 'Textaco',
    content:
      'Hola amor, ya sabes que a veces suelo hacer textos largos. Quería responder pero antes de hacerlo quería pensármelo muy bien y me dormí. Me sentía mal, cansado y con sueño. Ahora mismo sigo viajando y nos faltan 7-8 paradas por delante, posiblemente 2-3 horas más.\n\nPerdón por hacerte perdonar por segunda vez. Dijiste que caigo en la presión, no solo de Ágata, sino también de sus amigos Matthew y Laura. Menos mal que Ondrej no estaba dentro del plan que estaba intentando montar para follar. En la última noche me huía de ese tema, porque no para de decirme “has comprado los preservativos” y tal. Si quieres puedes preguntarle a Kevin, no te va a mentir; todo estaba planeado para que yo cayera.\n\nTú me dijiste que caigo fácil en la presión. Yo estaba muy cansado; de verdad fue un gran error. Me dijiste que no somos nada y yo quería pensármelo: “si tú y yo fuéramos novios no habría pasado, porque me sentiría más fuerte y podría decir que no”. Pero claro, ahora no somos novios, y obviamente quiero que lo seamos. Entiendo que tenemos que ir poco a poco y que no he cuidado bien la confianza. Tendré que recuperarla sí o sí por mis huevos.\n\nLo siento y quiero volver a intentarlo. Te agradezco un montón que hayamos intentado una y otra vez hasta miles de veces. Ahora me gustaría mucho, de verdad, poder quedar de vez en cuando, dándote el espacio y las cosas necesarias, sin presiones. Te lo digo con sinceridad: quiero que seas mi novia ya. Sé que estamos en proceso y a veces me siento inseguro, pero yo no quiero. Sabes de sobra que confío en ti y me encanta cómo me cuidas. Quiero que sigamos así. Espero que no hayas sentido una carga más ni una atención exagerada en los últimos meses.\n\nEstoy dispuesto a cuidarte y a todo. Quiero verte feliz. Lo siento, soy un niñato, infiel e inútil. No me merezco tanto, y soy muy estúpido a la hora de tomar decisiones. Perdóname de verdad.',
    date: '30/6/26',
  },
  {
    id: 'note-07-05-26',
    title: 'Ánimos',
    content:
      'Hola Lucía, seguramente cuando vayas a leer esto dirás “buenooo ya estamos Fran, el cartitas”. Sé que te da pereza leer un texto largo, pero merece la pena. Solo vengo a decirte una cosa: sé que este mes va a ser muy intenso para ti y que vas a estar “desaparecida” y lo entiendo. Es normal. Quiero que te sientas un apoyo más; ojalá pudiera desearte suerte cada examen, pero no sé si te va a gustar porque te sientes agobiada y con presión.\n\nSimplemente voy a estar aquí apoyándote. Si después de algún examen quieres hablar, comentar, explotar o soltar barbaridades, lo que sea, estaré ahí. No sé si te parece bien que un día después de un examen vaya a verte, te dé algo de comer y me pires. Que te vaya muy bien el último día de clase y mucha suerte en esos exámenes. Voy a estar ahí siempre.',
    date: '7/5/26',
  },
  {
    id: 'note-09-04-26',
    title: 'Cumple',
    content:
      'Muchas felicidades. Creo que ya me conoces, no te felicitaría así de forma, pero me gustaría agradecerte con un resumencito porque soy capaz de hacerte una carta. Puede que el texto exprese poco, pero con voz o LSE expresaría más.\n\nTe agradezco mucho por las cosas que me haces. Parece poco, pero son muchas cosas. No solo por mí, también por todo lo demás. He visto que has hecho muchas cosas a cambio de nada y eso demuestra que tienes un gran corazón, aunque te vea cabezona o con mala leche. Pero en el fondo te queremos.\n\nTambién te agradezco que estés ahí ayudando cuando estás mal, estuviste siempre ahí aguantándome. De verdad, no cambies nunca, por favor. Me haces feliz, me haces reír, sabes cuando miento, me conoces de sobra. Gracias por sentirme o hacerme seguro.\n\nSé que me enrollo mucho, resumiendo: gracias por todo de verdad, quiero y voy a estar a tu lado. Voy a apoyar tus decisiones, tus objetivos y tus sueños. Espero seguir siendo tu compañero de viaje aunque discutamos o pase algo. Siempre voy a estar ahí, en las malas y en las buenas. Ya que estás en una parte de mi corazón.\n\nY siento por insistir sobre el regalo personal. Dímelo que quieres, porque te lo mereces. Eres una chica increíble, no hay igual en este mundo. Te quiero.',
    date: '9/4/26',
  },
  {
    id: 'note-14-04-25',
    title: 'Para Lucía',
    content:
      'Hola Lucía, probablemente te dé pereza leer este textazo tan largo, pero esta vez es básicamente para darte las gracias. En algún momento ya te habré dado las gracias, pero aun así quería hacerlo de nuevo.\n\nPuedo decirte que eres una persona muy importante para mí. Aunque parezca mentira, has sido tú quien me ha enseñado muchas cosas, tanto buenas como malas, lecciones valiosas que me han marcado. También podría decir que fuiste la persona que más tiempo me gustó y, en algún momento, incluso llegué a enamorarme de ti.\n\nEs verdad que en algunos momentos te hice daño y llegué a decepcionarte. No supe valorar ni aprovechar las oportunidades que me diste. Sé que no merezco que me las vuelvas a dar, pero aun así siento que debo esforzarme por recuperar esa oportunidad. Te pido perdón por el daño que causé cuando no supe valorar lo que tenía.\n\nTambién sé que muchas de mis acciones no estuvieron a la altura, nada que ver con las tuyas. Eso también pudo haberte decepcionado, y reconozco que no cumplí con el compromiso que teníamos. Además, sé que eres una persona complicada a veces, y lo digo con cariño, pero eso no importa. Quiero que sepas que siempre estaré ahí para apoyarte, para estar a tu lado cuando me necesites.\n\nY es que tú estuviste ahí para mí cuando más lo necesitaba. Gracias por todos estos años en los que estuvimos charlando. Me gustaría decirte que nuestra conversación siempre ha sido especial, diferente a cualquier otra. Hubo momentos en los que compartimos una confianza enorme. Gracias a ti, incluso llegué a experimentar cosas que no se deberían.\n\nA pesar de las discusiones, siempre acabamos resolviéndolo. Sabemos que aunque pasen días o semanas sin hablar, al final algo nos empuja a volver a conversar. Hay algo que no nos deja estar mucho tiempo sin hablarnos.\n\nPor eso, gracias a ti una y mil veces por aguantar mis tonterías, mis mensajes, mis bromas y mi presencia. Al final eres tú quien me ha dado tantas lecciones y me ha enseñado lo que es la paciencia.\n\nTambién quiero pedirte un favor: me encantaría que nuestra relación, sea la que sea, tuviera unas pequeñas normas: respeto, comunicación y sinceridad. Y que si alguna vez escucho algo sobre ti, venga directamente a preguntártelo a ti, sin involucrar a terceros.\n\nGracias por ser como eres. Gracias por mostrarnos tal cual. Obviamente, quiero seguir siendo amigos. Y bueno, más que amigos también podría ser. Pero para eso, que sea lo que surja. Y el amor… esa mierda maravillosa.\n\nTe aprecio muchísimo. Me cuesta decirlo, pero… te quiero. Y de corazón, espero poder darte un abrazo sincero algún día.',
    date: '14/4/25',
  },
  {
    id: 'note-planes',
    title: 'Planes (compartido con Lucía)',
    content:
      '• Ver atardecer\n• Cenar\n• Desayunar juntos\n• Dormir juntos\n• Viajar / escapada\n• Ver una película juntos\n• Su pulsera\n• Funda\n• Comprar su collar\n• Picnic sorpresa\n• Ir al cine\n• Cocinar juntos\n• Meses de comida extranjera\n• Feria\n• Ir a tiendas y pillar un libro para ella\n• Fotomatón\n• Helados kalua\n• Paseo nocturno\n• Ir al mejorada\n• Acompañar a la uni\n• Comer mariscos\n• Pijamas conjuntados\n• TikToks juntos',
    date: 'Planes',
  },
];
