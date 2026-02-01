import { useGameStore } from '../../store/gameStore';
import Modal, { ModalButton } from './Modal';
import styles from './CardModal.module.css';

export default function CardModal() {
  const drawnCard = useGameStore(state => state.drawnCard);
  const executeCardAction = useGameStore(state => state.executeCardAction);

  if (!drawnCard) return null;

  const isChance = drawnCard.type === 'chance';

  return (
    <Modal
      isOpen={true}
      title={isChance ? 'Chance' : 'Community Chest'}
      showCloseButton={false}
      footer={
        <ModalButton variant="primary" onClick={executeCardAction}>
          OK
        </ModalButton>
      }
    >
      <div className={styles.container}>
        <div className={`${styles.card} ${isChance ? styles.chance : styles.communityChest}`}>
          <div className={styles.icon}>
            {isChance ? '❓' : '💰'}
          </div>
          <div className={styles.text}>{drawnCard.text}</div>
        </div>
      </div>
    </Modal>
  );
}
