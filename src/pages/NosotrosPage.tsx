// Página "Nosotros" — placeholder para contenido personal
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import styles from './chapters/chapters.module.css';
import sectionStyles from './sections.module.css';

export function NosotrosPage() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className={styles.page}>
        <header className={styles.header}>
          <button className={styles.back} onClick={() => navigate('/inicio')}>← Volver</button>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className={styles.eyebrow}>❤️ Lo que somos</span>
            <h1 className={styles.title}>Nosotros</h1>
          </motion.div>
        </header>

        <main className={styles.main}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={sectionStyles.chatNote}
          >
            <p>Esta sección está esperando tu historia. Aquí podrás escribir sobre lo que sois juntos.</p>
          </motion.div>

          {/* Placeholder de estadísticas románticas */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {[
              { label: 'Días juntos', value: '—' },
              { label: 'Primer mensaje', value: '—' },
              { label: 'Primera cita', value: '—' },
              { label: 'Lo que más me gusta de ti', value: 'Placeholder — añadir aquí' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: 'var(--space-4)',
                  background: 'var(--color-bg-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                }}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
                  {stat.label}
                </span>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent)', fontFamily: 'var(--font-serif)' }}>
                  {stat.value}
                </span>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </PageTransition>
  );
}
