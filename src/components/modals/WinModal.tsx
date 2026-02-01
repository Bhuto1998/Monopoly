import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { formatMoney } from '../../utils/helpers';
import { getPlayerNetWorth } from '../../utils/gameLogic';
import Modal, { ModalButton } from './Modal';
import styles from './WinModal.module.css';

export default function WinModal() {
  const winner = useGameStore(state => state.winner);
  const players = useGameStore(state => state.players);
  const properties = useGameStore(state => state.properties);
  const resetGame = useGameStore(state => state.resetGame);

  if (winner === null) return null;

  const winningPlayer = players[winner];
  const netWorth = getPlayerNetWorth(winningPlayer, properties);

  return (
    <Modal
      isOpen={true}
      title="Game Over!"
      showCloseButton={false}
    >
      <div className={styles.container}>
        <motion.div
          className={styles.trophy}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          🏆
        </motion.div>

        <motion.div
          className={styles.winner}
          style={{ color: winningPlayer.color }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {winningPlayer.name}
        </motion.div>

        <motion.div
          className={styles.winText}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          wins the game!
        </motion.div>

        <motion.div
          className={styles.stats}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className={styles.statRow}>
            <span>Final Cash</span>
            <span className={styles.value}>{formatMoney(winningPlayer.money)}</span>
          </div>
          <div className={styles.statRow}>
            <span>Properties Owned</span>
            <span className={styles.value}>{winningPlayer.properties.length}</span>
          </div>
          <div className={styles.statRow}>
            <span>Total Net Worth</span>
            <span className={styles.value}>{formatMoney(netWorth)}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <ModalButton variant="primary" onClick={resetGame}>
            Play Again
          </ModalButton>
        </motion.div>

        <motion.div
          className={styles.confetti}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          🎉 🎊 ✨ 🎉 🎊 ✨
        </motion.div>
      </div>
    </Modal>
  );
}
