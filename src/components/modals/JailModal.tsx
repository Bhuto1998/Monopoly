import { useGameStore } from '../../store/gameStore';
import { JAIL_FINE } from '../../data/constants';
import { formatMoney } from '../../utils/helpers';
import Modal from './Modal';
import styles from './JailModal.module.css';

export default function JailModal() {
  const currentPlayerIndex = useGameStore(state => state.currentPlayer);
  const players = useGameStore(state => state.players);
  const payJailFine = useGameStore(state => state.payJailFine);
  const useGetOutOfJailCard = useGameStore(state => state.useGetOutOfJailCard);
  const rollDice = useGameStore(state => state.rollDice);
  const setActiveModal = useGameStore(state => state.setActiveModal);

  const player = players[currentPlayerIndex];

  if (!player?.inJail) return null;

  const canPayFine = player.money >= JAIL_FINE;
  const hasJailCard = player.getOutOfJailCards > 0;

  const handlePayFine = () => {
    payJailFine();
    setActiveModal(null);
  };

  const handleUseCard = () => {
    useGetOutOfJailCard();
    setActiveModal(null);
  };

  const handleRoll = () => {
    setActiveModal(null);
    rollDice();
  };

  return (
    <Modal
      isOpen={true}
      title="You're in Jail!"
      showCloseButton={false}
    >
      <div className={styles.container}>
        <div className={styles.icon}>⛓️</div>
        <div className={styles.message}>
          Turn {player.jailTurns + 1} of 3 in jail
        </div>

        <div className={styles.options}>
          <button
            className={styles.option}
            onClick={handlePayFine}
            disabled={!canPayFine}
          >
            <span className={styles.optionIcon}>💵</span>
            <span className={styles.optionText}>Pay Fine</span>
            <span className={styles.optionDetail}>{formatMoney(JAIL_FINE)}</span>
          </button>

          <button
            className={styles.option}
            onClick={handleUseCard}
            disabled={!hasJailCard}
          >
            <span className={styles.optionIcon}>🎫</span>
            <span className={styles.optionText}>Use Card</span>
            <span className={styles.optionDetail}>
              {hasJailCard ? `${player.getOutOfJailCards} available` : 'None'}
            </span>
          </button>

          <button
            className={`${styles.option} ${styles.rollOption}`}
            onClick={handleRoll}
          >
            <span className={styles.optionIcon}>🎲</span>
            <span className={styles.optionText}>Roll for Doubles</span>
            <span className={styles.optionDetail}>
              {player.jailTurns === 2 ? 'Last chance!' : 'Need doubles to escape'}
            </span>
          </button>
        </div>

        {player.jailTurns === 2 && (
          <div className={styles.warning}>
            If you don't roll doubles, you'll pay the fine automatically!
          </div>
        )}
      </div>
    </Modal>
  );
}
