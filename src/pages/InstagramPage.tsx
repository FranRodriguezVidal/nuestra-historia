// Sección Instagram
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import styles from './sections.module.css';

const POSTS = [
  {
    id: '1',
    image: 'https://picsum.photos/seed/ig1/600/600',
    likes: 147,
    caption: 'Placeholder — añadir descripción real aquí 📸',
    date: 'Hace 3 meses',
  },
  {
    id: '2',
    image: 'https://picsum.photos/seed/ig2/600/600',
    likes: 89,
    caption: 'Un momento que nunca olvidaré. Placeholder.',
    date: 'Hace 5 meses',
  },
  {
    id: '3',
    image: 'https://picsum.photos/seed/ig3/600/600',
    likes: 203,
    caption: 'Placeholder — reemplazar con recuerdo real ✨',
    date: 'Hace 7 meses',
  },
  {
    id: '4',
    image: 'https://picsum.photos/seed/ig4/600/600',
    likes: 312,
    caption: 'Este día fue especial. Placeholder.',
    date: 'Hace 9 meses',
  },
];

export function InstagramPage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/instagram.svg" alt="Instagram" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Instagram</h1>
            <p className={styles.sectionDesc}>Todo empezó aquí.</p>
            <p className={styles.sectionDesc}>Aquí fue la primera vez que supe que tú existías.</p>
          </div>
        </header>

        <main className={styles.content}>
          {/* Cuadrícula estilo Instagram */}
          <div className={styles.igGrid}>
            {POSTS.map((post, i) => (
              <motion.div
                key={post.id}
                className={styles.igPost}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                <img src={post.image} alt={post.caption} className={styles.igImage} loading="lazy" />
                <div className={styles.igOverlay}>
                  <span className={styles.igLikes}>♥ {post.likes}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Posts detallados */}
          <div className={styles.igPosts}>
            {POSTS.slice(0, 2).map((post, i) => (
              <motion.article
                key={`detail-${post.id}`}
                className={styles.igCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <img src={post.image} alt={post.caption} className={styles.igCardImage} loading="lazy" />
                <div className={styles.igCardBody}>
                  <p className={styles.igCaption}>{post.caption}</p>
                  <div className={styles.igMeta}>
                    <span className={styles.igDate}>{post.date}</span>
                    <span className={styles.igLikesSmall}>♥ {post.likes}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
