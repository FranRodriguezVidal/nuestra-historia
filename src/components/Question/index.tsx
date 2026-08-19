import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Question.module.css';

interface Props {
  question: string;
  options: string[];
  onAnswer?: (answer: string) => void;
}

export function Question({ question, options, onAnswer }: Props) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    if (selected) return;
    setSelected(option);
    onAnswer?.(option);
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
            key={opt}
            className={`${styles.option} ${selected === opt ? styles.selected : ''} ${selected && selected !== opt ? styles.dimmed : ''}`}
            onClick={() => handleSelect(opt)}
            whileHover={!selected ? { scale: 1.02 } : {}}
            whileTap={!selected ? { scale: 0.97 } : {}}
          >
            {opt}
            {selected === opt && (
              <motion.span
                className={styles.check}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                ✓
              </motion.span>
            )}
          </motion.button>
        ))}
      </div>
      {selected && (
        <motion.p
          className={styles.thanks}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Gracias por responder ✨
        </motion.p>
      )}
    </motion.div>
  );
}
