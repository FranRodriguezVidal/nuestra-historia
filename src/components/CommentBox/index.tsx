import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './CommentBox.module.css';

interface Props {
  prompt: string;
  onSubmit?: (text: string) => void;
}

export function CommentBox({ prompt, onSubmit }: Props) {
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || sent) return;
    setSent(true);
    onSubmit?.(text.trim());
  };

  return (
    <motion.div
      className={styles.container}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <p className={styles.prompt}>{prompt}</p>
      {!sent ? (
        <form className={styles.form} onSubmit={handleSubmit}>
          <textarea
            className={styles.textarea}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escribe aquí..."
            rows={3}
            maxLength={500}
          />
          <div className={styles.footer}>
            <span className={styles.count}>{text.length}/500</span>
            <motion.button
              type="submit"
              className={styles.submit}
              disabled={!text.trim()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Enviar
            </motion.button>
          </div>
        </form>
      ) : (
        <motion.div
          className={styles.success}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <span>✨</span>
          <p>¡Gracias por compartir!</p>
        </motion.div>
      )}
    </motion.div>
  );
}
