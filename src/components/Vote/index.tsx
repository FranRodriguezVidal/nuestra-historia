import { useState } from 'react';
import { motion } from 'framer-motion';
import type { VoteOption } from '../../types';
import styles from './Vote.module.css';

interface Props {
  question: string;
  options: VoteOption[];
  onVote?: (optionId: string) => void;
}

export function Vote({ question, options, onVote }: Props) {
  const [voted, setVoted] = useState<string | null>(null);

  const handleVote = (optionId: string) => {
    if (voted) return;
    setVoted(optionId);
    onVote?.(optionId);
  };

  return (
    <motion.div
      className={styles.container}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <p className={styles.question}>{question}</p>
      <div className={styles.options}>
        {options.map((opt) => (
          <motion.button
            key={opt.id}
            className={`${styles.option} ${voted === opt.id ? styles.voted : ''}`}
            onClick={() => handleVote(opt.id)}
            whileHover={!voted ? { scale: 1.03 } : {}}
            whileTap={!voted ? { scale: 0.96 } : {}}
          >
            {opt.image && (
              <span className={styles.optionIcon}>
                <img src={opt.image} alt={opt.label} className={styles.optionImage} />
              </span>
            )}
            {!opt.image && opt.emoji && <span className={styles.emoji}>{opt.emoji}</span>}
            <span>{opt.label}</span>
          </motion.button>
        ))}
      </div>
      {voted && (
        <motion.p
          className={styles.thanks}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Tu respuesta ha sido guardada ✨
        </motion.p>
      )}
    </motion.div>
  );
}
