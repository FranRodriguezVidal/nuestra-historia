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
    id: 'galeria',
    title: 'Galería',
    description: 'Un álbum de recuerdos que nunca olvidaré.',
    icon: '/icons/galeria.png',
    route: '/galeria',
    color: '#8B5CF6',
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
    id: 'musica',
    title: 'Spofity',
    description: 'Nuestras canciones favoritas, dedicaciones y un recuerdo inolvidable en el Wanda con Bad Bunny.',
    icon: '/icons/spofity.webp',
    route: '/musica',
    color: '#1DB954',
    isImage: true,
  },
  {
    id: 'notas',
    title: 'Comentario',
    description:
      'Aquí donde escribo mini cartas, que te escribía incluso que no llegabas a leer y también compartimos nuestros planes y objetivos como el calendario.',
    icon: '/icons/notas.webp',
    route: '/notas',
    color: '#F59E0B',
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
    title: 'Placeholder Song',
    artist: 'Artista placeholder',
    why: 'Esta canción me recuerda a ti porque... (añadir texto real)',
    note: 'La escuchábamos cuando... (añadir historia real)',
  },
  {
    id: 'song-2',
    title: 'Nuestra canción',
    artist: 'Artista placeholder',
    why: 'Sonaba de fondo cuando... (añadir historia real)',
  },
];

export const SAMPLE_NOTES: Note[] = [
  {
    id: 'note-1',
    title: 'Lo que siento',
    content:
      'Esta es una nota placeholder. Aquí escribirás lo que sientes, tus pensamientos y recuerdos. Sustitúyela por tu texto real cuando llegue el momento.',
    date: '2024-01-15',
  },
  {
    id: 'note-2',
    title: 'Un pensamiento',
    content:
      'Otra nota de ejemplo. El espacio es tuyo para escribir lo que quieras recordar.',
    date: '2024-02-14',
  },
];
