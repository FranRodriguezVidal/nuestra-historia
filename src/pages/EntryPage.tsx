// Portada de entrada
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import styles from './EntryPage.module.css';

export function EntryPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      {/* Fondo decorativo */}
      <div className={styles.bg}>
        <motion.div
          className={styles.orb1}
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className={styles.orb2}
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
      </div>

      {/* Contenido principal */}
      <div className={styles.content}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            ✦ para ti ✦
          </motion.p>

          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            Nuestra
            <br />
            <span className={styles.titleAccent}>historia</span>
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            Un recorrido por todo lo que vivimos.
          </motion.p>
        </motion.div>

        <motion.div
          className={styles.cta}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.button
            className={styles.enterButton}
            onClick={() => navigate('/inicio')}
            whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(201, 169, 110, 0.35)' }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Entrar</span>
            <motion.span
              className={styles.buttonArrow}
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>

        <motion.div
          className={styles.decoration}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          <span className={styles.decorLine} />
          <span className={styles.decorHeart}>♥</span>
          <span className={styles.decorLine} />
        </motion.div>
      </div>
    </div>
  );
}
