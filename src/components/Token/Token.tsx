import { motion } from 'framer-motion';
import { PLAYER_TOKENS } from '../../data/constants';
import styles from './Token.module.css';

interface TokenProps {
  playerId: number;
  color: string;
  isCurrent: boolean;
}

export default function Token({ playerId, color, isCurrent }: TokenProps) {
  return (
    <motion.div
      className={`${styles.token} ${isCurrent ? styles.current : ''}`}
      style={{
        backgroundColor: color,
        color: color,
      }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
    >
      {PLAYER_TOKENS[playerId]}
    </motion.div>
  );
}

interface TokenContainerProps {
  children: React.ReactNode;
}

export function TokenContainer({ children }: TokenContainerProps) {
  return <div className={styles.tokenContainer}>{children}</div>;
}
