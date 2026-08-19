// Página principal con las secciones de la historia
import { motion } from 'framer-motion';
import { StoryCard } from '../components/StoryCard';
import { PdfButton } from '../components/PdfButton';
import { STORY_SECTIONS } from '../utils/content';
import styles from './HomePage.module.css';

export function HomePage() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <motion.header
        className={styles.header}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.headerInner}>
          <h1 className={styles.logo}>Nuestra historia</h1>
          <p className={styles.tagline}>Un recorrido por todo lo que vivimos.</p>
        </div>
      </motion.header>

      {/* Secciones */}
      <main className={styles.main}>
        <motion.div
          className={styles.sectionLabel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className={styles.labelLine} />
          <span className={styles.labelText}>Explora</span>
          <span className={styles.labelLine} />
        </motion.div>

        <div className={styles.cards}>
          {STORY_SECTIONS.map((section, i) => (
            <StoryCard key={section.id} section={section} index={i} />
          ))}
        </div>

        {/* PDF */}
        <motion.div
          className={styles.pdfSection}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <PdfButton />
        </motion.div>
      </main>
    </div>
  );
}
