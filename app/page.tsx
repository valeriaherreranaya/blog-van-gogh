import Link from 'next/link';
import Image from 'next/image';

const basePath = '/blog-van-gogh';

const posts = [
  {
    slug: 'color-emocion',
    title: 'El color como lenguaje emocional',
    date: '2025-11-03',
    cover: `${basePath}/images/girasoles.jpg`,
    excerpt:
      'Van Gogh utilizó el color como una forma de expresar sus emociones más profundas.',
  },
  {
    slug: 'luz-y-movimiento',
    title: 'Luz y movimiento: más allá de la forma',
    date: '2025-11-04',
    cover: `${basePath}/images/noche-estrellada.jpg`,
    excerpt:
      'El movimiento y la energía en su trazo convierten lo cotidiano en poesía visual.',
  },
  {
    slug: 'vision-interior',
    title: 'La visión interior del artista',
    date: '2025-11-05',
    cover: `${basePath}/images/autorretrato.jpg`,
    excerpt:
      'Una reflexión sobre cómo el arte refleja la sensibilidad y los pensamientos del alma.',
  },
];

export default function Home() {
  return (
    <div className="py-4 text-center">
      <h1 className="display-5 fw-bold">Blog Van Gogh 🎨</h1>

      <p className="lead text-muted">
        Un espacio para explorar la luz, el color y la emoción en la obra de
        Vincent Van Gogh.
      </p>

      <div className="row g-4 mt-4">
        {posts.map((post) => (
          <div key={post.slug} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <Image
                src={post.cover}
                alt={post.title}
                width={800}
                height={500}
                className="card-img-top"
              />

              <div className="card-body">
                <h5 className="card-title">{post.title}</h5>

                <p className="text-muted small">
                  {new Date(post.date).toLocaleDateString('es-MX')}
                </p>

                <p className="card-text">{post.excerpt}</p>

                <Link
                  href={`/posts/${post.slug}`}
                  className="btn btn-primary"
                >
                  Leer más
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
