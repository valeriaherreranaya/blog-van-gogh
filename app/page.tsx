import Link from 'next/link';
import Image from 'next/image';

const basePath = "/blog-van-gogh";

const posts = [
  {
    slug: 'color-emocion',
    title: 'El color como lenguaje emocional',
    date: '2025-11-03',
    cover: `${basePath}/images/girasoles.jpg`,
    excerpt: 'Van Gogh utilizó el color como una forma de expresar sus emociones más profundas.',
  },
  {
    slug: 'luz-y-movimiento',
    title: 'Luz y movimiento: más allá de la forma',
    date: '2025-11-04',
    cover: `${basePath}/images/noche-estrellada.jpg`,
    excerpt: 'El movimiento y la energía en su trazo convierten lo cotidiano en poesía visual.',
  },
  {
    slug: 'vision-interior',
    title: 'La visión interior del artista',
    date: '2025-11-05',
    cover: `${basePath}/images/autorretrato.jpg`,
    excerpt: 'Una reflexión sobre cómo el arte refleja la sensibilidad y los pensamientos del alma.',
  },
];
