import { useGameStore } from '../../store/gameStore';
import { formatMoney } from '../../utils/helpers';
import { getPlayerNetWorth } from '../../utils/gameLogic';
import Modal, { ModalButton } from './Modal';
import styles from './BankruptcyModal.module.css';

export default function BankruptcyModal() {
  const players = useGameStore(state => state.players);
  const currentPlayer = useGameStore(state => state.currentPlayer);
  const properties = useGameStore(state => state.properties);
  const declareBankruptcy = useGameStore(state => state.declareBankruptcy);
  const setActiveModal = useGameStore(state => state.setActiveModal);

  const player = players[currentPlayer];
  const netWorth = getPlayerNetWorth(player, properties);
  const debt = Math.abs(player.money);

  const hasAssetsToSell = player.properties.some(propId => {
    const propState = properties[propId];
    return propState && (propState.houses > 0 || !propState.isMortgaged);
  });

  const handleDeclare = () => {
    declareBankruptcy();
  };

  const handleManageAssets = () => {
    setActiveModal('build');
  };

  return (
    <Modal
      isOpen={true}
      title="Bankruptcy Warning!"
      showCloseButton={false}
    >
      <div className={styles.container}>
        <div className={styles.icon}>💸</div>

        <div className={styles.message}>
          <strong>{player.name}</strong>, you owe more than you have!
        </div>

        <div className={styles.stats}>
          <div className={styles.statRow}>
            <span>Current Balance</span>
            <span className={styles.negative}>{formatMoney(player.money)}</span>
          </div>
          <div className={styles.statRow}>
            <span>Net Worth (Assets)</span>
            <span className={styles.positive}>{formatMoney(netWorth)}</span>
          </div>
        </div>

        {netWorth >= debt && hasAssetsToSell ? (
          <div className={styles.canRecover}>
            <p>You can sell houses or mortgage properties to cover your debt.</p>
            <ModalButton variant="primary" onClick={handleManageAssets}>
              Manage Properties
            </ModalButton>
          </div>
        ) : (
          <div className={styles.cantRecover}>
            <p>You don't have enough assets to cover your debt.</p>
            <ModalButton variant="danger" onClick={handleDeclare}>
              Declare Bankruptcy
            </ModalButton>
          </div>
        )}
      </div>
    </Modal>
  );
}
