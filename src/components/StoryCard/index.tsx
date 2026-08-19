import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { StorySection } from '../../types';
import styles from './StoryCard.module.css';

interface Props {
  section: StorySection;
  index: number;
}

export function StoryCard({ section, index }: Props) {
  const navigate = useNavigate();

  return (
    <motion.button
      className={styles.card}
      onClick={() => navigate(section.route)}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.97 }}
      style={{ '--card-accent': section.color } as React.CSSProperties}
    >
      <span className={styles.icon}>
        {section.isImage
          ? <img src={section.icon} alt={section.title} className={styles.iconImg} />
          : section.icon}
      </span>
      <div className={styles.content}>
        <h3 className={styles.title}>{section.title}</h3>
        <p className={styles.description}>{section.description}</p>
      </div>
      <span className={styles.arrow}>›</span>
    </motion.button>
  );
}
