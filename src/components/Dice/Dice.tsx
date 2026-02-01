import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './Dice.module.css';

interface DiceProps {
  values: [number, number] | null;
  isRolling?: boolean;
}

function Die({ value, isRolling }: { value: number; isRolling: boolean }) {
  return (
    <motion.div
      className={`${styles.die} ${isRolling ? styles.rolling : ''}`}
      data-value={value}
      initial={false}
      animate={isRolling ? { rotate: 360 } : { rotate: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className={styles.pip} />
      ))}
    </motion.div>
  );
}

export default function Dice({ values, isRolling = false }: DiceProps) {
  const [displayValues, setDisplayValues] = useState<[number, number]>([1, 1]);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    if (values && !isRolling) {
      setDisplayValues(values);
    }
  }, [values, isRolling]);

  useEffect(() => {
    if (isRolling) {
      setRolling(true);
      const interval = setInterval(() => {
        setDisplayValues([
          Math.floor(Math.random() * 6) + 1,
          Math.floor(Math.random() * 6) + 1,
        ]);
      }, 100);

      const timeout = setTimeout(() => {
        clearInterval(interval);
        setRolling(false);
        if (values) {
          setDisplayValues(values);
        }
      }, 500);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [isRolling, values]);

  const isDoubles = values && values[0] === values[1];
  const total = values ? values[0] + values[1] : 0;

  return (
    <div className={styles.container}>
      <div className={styles.diceRow}>
        <Die value={displayValues[0]} isRolling={rolling} />
        <Die value={displayValues[1]} isRolling={rolling} />
      </div>

      {values ? (
        <>
          <div className={styles.total}>
            Total: <span className={styles.totalValue}>{total}</span>
          </div>
          {isDoubles && (
            <motion.div
              className={styles.doubles}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500 }}
            >
              ✨ Doubles!
            </motion.div>
          )}
        </>
      ) : (
        <div className={styles.placeholder}>Roll the dice to start</div>
      )}
    </div>
  );
}
