// Página de listado de capítulos
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { SAMPLE_CHAPTER } from '../utils/content';
import styles from './chapters/chapters.module.css';

// Placeholder de capítulos — añadir los reales aquí
const CHAPTERS = [SAMPLE_CHAPTER];

export function HistoriaPage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.header}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div>
            <span className={styles.eyebrow}>📖 El libro de nuestra historia</span>
            <h1 className={styles.title}>Nuestra historia</h1>
            <p className={styles.subtitle}>Capítulo a capítulo, así fue como todo pasó.</p>
          </div>
        </header>

        <main className={styles.main}>
          {CHAPTERS.map((chapter, i) => (
            <motion.div
              key={chapter.id}
              className={styles.chapterCard}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              onClick={() => navigate(`/historia/${chapter.id}`)}
            >
              <div className={styles.chapterNumber}>
                Capítulo {chapter.number}
              </div>
              <h2 className={styles.chapterTitle}>{chapter.title}</h2>
              {chapter.description && (
                <p className={styles.chapterDesc}>{chapter.description}</p>
              )}
              <div className={styles.chapterMeta}>
                {chapter.subchapters.length} subcapítulos
                <span className={styles.chapterArrow}>→</span>
              </div>
            </motion.div>
          ))}
        </main>
      </div>
    </PageTransition>
  );
}
