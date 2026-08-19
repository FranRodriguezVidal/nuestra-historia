import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './PinPage.module.css';

const CORRECT_PIN = '200526';
const HINT = 'el código... imagina que estás usando el móvil del programador infiel';

interface Props {
  onUnlock: () => void;
}

export function PinPage({ onUnlock }: Props) {
  const [pin, setPin] = useState('');
  const [shake, setShake] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (pin.length === CORRECT_PIN.length) {
      if (pin === CORRECT_PIN) {
        setUnlocked(true);
        setTimeout(() => onUnlock(), 900);
      } else {
        setShake(true);
        setTimeout(() => {
          setShake(false);
          setPin('');
        }, 600);
      }
    }
  }, [pin, onUnlock]);

  const handleKey = (digit: string) => {
    if (pin.length < CORRECT_PIN.length && !unlocked) {
      setPin((p) => p + digit);
    }
  };

  const handleDelete = () => {
    setPin((p) => p.slice(0, -1));
  };

  const keys = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', '⌫'],
  ];

  return (
    <div className={styles.page}>
      {/* Fondo */}
      <div className={styles.bg}>
        <motion.div
          className={styles.orb1}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className={styles.orb2}
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <div className={styles.content}>
        {/* Título */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className={styles.title}>Introduce el código</p>

          {/* Pista */}
          <button
            className={styles.hintToggle}
            onClick={() => setShowHint((v) => !v)}
          >
            {showHint ? 'Ocultar pista' : '¿Necesitas una pista?'}
          </button>

          <AnimatePresence>
            {showHint && (
              <motion.p
                className={styles.hint}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                💡 {HINT}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Puntos del PIN */}
        <motion.div
          className={`${styles.dots} ${shake ? styles.shake : ''} ${unlocked ? styles.dotsUnlocked : ''}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {Array.from({ length: CORRECT_PIN.length }).map((_, i) => (
            <motion.div
              key={i}
              className={`${styles.dot} ${i < pin.length ? styles.dotFilled : ''}`}
              animate={i < pin.length ? { scale: [1, 1.3, 1] } : { scale: 1 }}
              transition={{ duration: 0.15 }}
            />
          ))}
        </motion.div>

        {/* Teclado estilo iPhone */}
        <motion.div
          className={styles.keypad}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {keys.map((row, ri) => (
            <div key={ri} className={styles.row}>
              {row.map((key, ki) => {
                if (key === '') {
                  return <div key={ki} className={styles.keyEmpty} />;
                }
                if (key === '⌫') {
                  return (
                    <motion.button
                      key={ki}
                      className={`${styles.key} ${styles.keyDelete}`}
                      onClick={handleDelete}
                      whileTap={{ scale: 0.88, backgroundColor: 'rgba(255,255,255,0.1)' }}
                    >
                      ⌫
                    </motion.button>
                  );
                }
                return (
                  <motion.button
                    key={ki}
                    className={styles.key}
                    onClick={() => handleKey(key)}
                    whileTap={{ scale: 0.88, backgroundColor: 'rgba(255,255,255,0.15)' }}
                  >
                    <span className={styles.keyDigit}>{key}</span>
                    <span className={styles.keyLetters}>
                      {keyLabels[key] ?? ''}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          ))}
        </motion.div>

        {/* Éxito */}
        <AnimatePresence>
          {unlocked && (
            <motion.div
              className={styles.success}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              ✓
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const keyLabels: Record<string, string> = {
  '1': '',
  '2': 'ABC',
  '3': 'DEF',
  '4': 'GHI',
  '5': 'JKL',
  '6': 'MNO',
  '7': 'PQRS',
  '8': 'TUV',
  '9': 'WXYZ',
  '0': '+',
};
