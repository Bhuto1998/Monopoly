import { useGameStore } from '../../store/gameStore';
import { boardSpaces } from '../../data/boardSpaces';
import { COLOR_GROUP_CSS } from '../../data/constants';
import { formatMoney } from '../../utils/helpers';
import { hasMonopoly, canBuildOnProperty, canSellHouse } from '../../utils/gameLogic';
import Modal from './Modal';
import styles from './BuildModal.module.css';

export default function BuildModal() {
  const players = useGameStore(state => state.players);
  const currentPlayer = useGameStore(state => state.currentPlayer);
  const properties = useGameStore(state => state.properties);
  const availableHouses = useGameStore(state => state.availableHouses);
  const availableHotels = useGameStore(state => state.availableHotels);
  const buildHouse = useGameStore(state => state.buildHouse);
  const sellHouse = useGameStore(state => state.sellHouse);
  const mortgageProperty = useGameStore(state => state.mortgageProperty);
  const unmortgageProperty = useGameStore(state => state.unmortgageProperty);
  const setActiveModal = useGameStore(state => state.setActiveModal);

  const player = players[currentPlayer];
  const playerProperties = player.properties
    .map(id => ({ space: boardSpaces[id], state: properties[id] }))
    .filter(p => p.space.type === 'property');

  const monopolies = new Set<string>();
  playerProperties.forEach(p => {
    if (p.space.colorGroup && hasMonopoly(player.id, p.space.colorGroup, properties)) {
      monopolies.add(p.space.colorGroup);
    }
  });

  const renderPropertyRow = (propId: number) => {
    const space = boardSpaces[propId];
    const propState = properties[propId];

    const canBuild = canBuildOnProperty(propId, player.id, properties, availableHouses);
    const canSell = canSellHouse(propId, player.id, properties);
    const canMortgage = propState.houses === 0 && !propState.isMortgaged;
    const canUnmortgage = propState.isMortgaged && player.money >= (space.mortgage || 0) * 1.1;

    const houseCost = space.houseCost || 0;
    const sellValue = Math.floor(houseCost / 2);
    const unmortgageCost = Math.floor((space.mortgage || 0) * 1.1);

    return (
      <div key={propId} className={styles.propertyRow}>
        <div className={styles.propertyInfo}>
          <span
            className={styles.colorDot}
            style={{ backgroundColor: space.colorGroup ? COLOR_GROUP_CSS[space.colorGroup] : undefined }}
          />
          <span className={styles.propertyName}>{space.name}</span>
          <span className={styles.buildingStatus}>
            {propState.isMortgaged ? (
              <span className={styles.mortgaged}>Mortgaged</span>
            ) : propState.houses === 5 ? (
              <span className={styles.hotel}>🏨</span>
            ) : propState.houses > 0 ? (
              <span className={styles.houses}>{'🏠'.repeat(propState.houses)}</span>
            ) : null}
          </span>
        </div>

        <div className={styles.actions}>
          {propState.isMortgaged ? (
            <button
              className={styles.actionBtn}
              onClick={() => unmortgageProperty(propId)}
              disabled={!canUnmortgage}
              title={`Unmortgage for ${formatMoney(unmortgageCost)}`}
            >
              Unmortgage ({formatMoney(unmortgageCost)})
            </button>
          ) : (
            <>
              <button
                className={`${styles.actionBtn} ${styles.sell}`}
                onClick={() => sellHouse(propId)}
                disabled={!canSell}
                title={`Sell for ${formatMoney(sellValue)}`}
              >
                − {formatMoney(sellValue)}
              </button>
              <button
                className={`${styles.actionBtn} ${styles.build}`}
                onClick={() => buildHouse(propId)}
                disabled={!canBuild}
                title={`Build for ${formatMoney(houseCost)}`}
              >
                + {formatMoney(houseCost)}
              </button>
              <button
                className={`${styles.actionBtn} ${styles.mortgage}`}
                onClick={() => mortgageProperty(propId)}
                disabled={!canMortgage}
                title={`Mortgage for ${formatMoney(space.mortgage || 0)}`}
              >
                ⓜ
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <Modal
      isOpen={true}
      onClose={() => setActiveModal(null)}
      title="Build & Manage Properties"
    >
      <div className={styles.container}>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Your Money</span>
            <span className={styles.statValue}>{formatMoney(player.money)}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Houses Available</span>
            <span className={styles.statValue}>{availableHouses}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Hotels Available</span>
            <span className={styles.statValue}>{availableHotels}</span>
          </div>
        </div>

        {monopolies.size > 0 ? (
          <div className={styles.propertyList}>
            {Array.from(monopolies).map(colorGroup => (
              <div key={colorGroup} className={styles.colorGroup}>
                <div
                  className={styles.colorGroupHeader}
                  style={{ backgroundColor: COLOR_GROUP_CSS[colorGroup as keyof typeof COLOR_GROUP_CSS] }}
                >
                  {colorGroup.charAt(0).toUpperCase() + colorGroup.slice(1)}
                </div>
                {playerProperties
                  .filter(p => p.space.colorGroup === colorGroup)
                  .map(p => renderPropertyRow(p.space.id))}
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.noMonopolies}>
            You need a complete color set (monopoly) to build houses.
          </div>
        )}

        {playerProperties.filter(p => !monopolies.has(p.space.colorGroup || '')).length > 0 && (
          <div className={styles.otherProperties}>
            <div className={styles.sectionTitle}>Other Properties (Mortgage Only)</div>
            {playerProperties
              .filter(p => !monopolies.has(p.space.colorGroup || ''))
              .map(p => renderPropertyRow(p.space.id))}
          </div>
        )}
      </div>
    </Modal>
  );
}
