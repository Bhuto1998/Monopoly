import { useGameStore } from '../../store/gameStore';
import { boardSpaces } from '../../data/boardSpaces';
import { formatMoney } from '../../utils/helpers';
import styles from './ActionPanel.module.css';

export default function ActionPanel() {
  const phase = useGameStore(state => state.phase);
  const currentPlayerIndex = useGameStore(state => state.currentPlayer);
  const players = useGameStore(state => state.players);
  const selectedProperty = useGameStore(state => state.selectedProperty);
  const rollDice = useGameStore(state => state.rollDice);
  const buyProperty = useGameStore(state => state.buyProperty);
  const declineProperty = useGameStore(state => state.declineProperty);
  const endTurn = useGameStore(state => state.endTurn);
  const setActiveModal = useGameStore(state => state.setActiveModal);

  const currentPlayer = players[currentPlayerIndex];
  const space = selectedProperty !== null ? boardSpaces[selectedProperty] : null;

  const canRoll = phase === 'rolling';
  const canBuy = phase === 'buying' && space && currentPlayer.money >= (space.price || 0);
  const canEndTurn = phase === 'landed';
  const hasProperties = currentPlayer?.properties.length > 0;

  const renderBuyingPhase = () => {
    if (phase !== 'buying' || !space) return null;

    return (
      <div className={styles.buyPrompt}>
        <div className={styles.propertyName}>{space.name}</div>
        <div className={styles.propertyPrice}>{formatMoney(space.price || 0)}</div>
      </div>
    );
  };

  return (
    <div className={styles.panel}>
      <div className={styles.title}>Actions</div>

      {renderBuyingPhase()}

      <div className={styles.buttons}>
        {phase === 'buying' ? (
          <>
            <button
              className={`${styles.btn} ${styles.success}`}
              onClick={buyProperty}
              disabled={!canBuy}
            >
              💰 Buy
            </button>
            <button
              className={`${styles.btn} ${styles.danger}`}
              onClick={declineProperty}
            >
              🔨 Auction
            </button>
          </>
        ) : (
          <>
            <button
              className={`${styles.btn} ${styles.primary}`}
              onClick={rollDice}
              disabled={!canRoll}
            >
              🎲 Roll Dice
            </button>

            <button
              className={`${styles.btn} ${styles.secondary}`}
              onClick={() => setActiveModal('build')}
              disabled={!hasProperties}
            >
              🏠 Build
            </button>

            <button
              className={`${styles.btn} ${styles.secondary}`}
              onClick={() => setActiveModal('trade')}
              disabled={players.filter(p => !p.isBankrupt).length < 2}
            >
              🤝 Trade
            </button>

            <button
              className={`${styles.btn} ${styles.secondary} ${styles.fullWidth}`}
              onClick={endTurn}
              disabled={!canEndTurn}
            >
              ✓ End Turn
            </button>
          </>
        )}
      </div>
    </div>
  );
}
