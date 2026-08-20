// Sección Galería
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { SAMPLE_PHOTOS } from '../utils/content';
import styles from './sections.module.css';

export function GaleriaPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<typeof SAMPLE_PHOTOS[0] | null>(null);

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.sectionHeader}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <div className={styles.headerContent}>
            <img src="/icons/galeria.png" alt="Galería" className={styles.sectionIconImage} />
            <h1 className={styles.sectionTitle}>Galería</h1>
            <p className={styles.sectionDesc}>Un álbum de recuerdos que nunca olvidaré.</p>
          </div>
        </header>

        <main className={styles.content}>
          <div className={styles.galleryIntro}>
            <p className={styles.sectionDesc}>No son muchas fotos, pero cada una guarda un recuerdo que nunca voy a olvidar. Gracias por todo, por cada momento, por cada risa y por cada detalle que me hizo sentirte aún más cerca. Te quiero.</p>
          </div>

          <div className={styles.gallery}>
            {SAMPLE_PHOTOS.slice(0, 10).map((photo, i) => (
              <motion.button
                key={photo.id}
                className={styles.galleryItem}
                onClick={() => setSelected(photo)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                {photo.caption && (
                  <div className={styles.galleryCaption}>{photo.caption}</div>
                )}
              </motion.button>
            ))}
          </div>
        </main>

        {/* Lightbox */}
        <AnimatePresence>
          {selected && (
            <motion.div
              className={styles.lightbox}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                className={styles.lightboxContent}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                onClick={(e) => e.stopPropagation()}
              >
                <img src={selected.src} alt={selected.alt} />
                {selected.caption && <p className={styles.lightboxCaption}>{selected.caption}</p>}
                {selected.date && <p className={styles.lightboxDate}>{selected.date}</p>}
                <button className={styles.lightboxClose} onClick={() => setSelected(null)}>✕</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
