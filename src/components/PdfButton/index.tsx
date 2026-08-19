import { motion } from 'framer-motion';
import styles from './PdfButton.module.css';

export function PdfButton() {
  const handleClick = () => {
    // TODO: implementar generación de PDF real
    alert('La descarga del PDF estará disponible próximamente.');
  };

  return (
    <motion.button
      className={styles.button}
      onClick={handleClick}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className={styles.icon}>📄</span>
      <span>Descargar nuestra historia en PDF</span>
    </motion.button>
  );
}
