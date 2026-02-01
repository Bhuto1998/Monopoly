import { useGameStore } from '../../store/gameStore';
import { boardSpaces } from '../../data/boardSpaces';
import { COLOR_GROUP_CSS, RAILROAD_RENTS, UTILITY_MULTIPLIERS } from '../../data/constants';
import { formatMoney } from '../../utils/helpers';
import { hasMonopoly } from '../../utils/gameLogic';
import Modal, { ModalButton } from './Modal';
import styles from './PropertyCard.module.css';

export default function PropertyCard() {
  const selectedProperty = useGameStore(state => state.selectedProperty);
  const properties = useGameStore(state => state.properties);
  const players = useGameStore(state => state.players);
  const currentPlayer = useGameStore(state => state.currentPlayer);
  const setSelectedProperty = useGameStore(state => state.setSelectedProperty);
  const mortgageProperty = useGameStore(state => state.mortgageProperty);
  const unmortgageProperty = useGameStore(state => state.unmortgageProperty);

  if (selectedProperty === null) return null;

  const space = boardSpaces[selectedProperty];
  const propState = properties[selectedProperty];
  const owner = propState?.ownerId !== null ? players[propState.ownerId] : null;
  const isOwner = propState?.ownerId === currentPlayer;
  const playerHasMonopoly = owner && space.colorGroup
    ? hasMonopoly(owner.id, space.colorGroup, properties)
    : false;

  const handleClose = () => setSelectedProperty(null);

  const handleMortgage = () => {
    if (propState?.isMortgaged) {
      unmortgageProperty(selectedProperty);
    } else {
      mortgageProperty(selectedProperty);
    }
  };

  const renderRentTable = () => {
    if (space.type === 'property' && space.rent) {
      return (
        <div className={styles.rentTable}>
          <div className={styles.rentRow}>
            <span>Rent</span>
            <span>{formatMoney(space.rent[0])}</span>
          </div>
          <div className={styles.rentRow}>
            <span>With Monopoly</span>
            <span>{formatMoney(space.rent[0] * 2)}</span>
          </div>
          <div className={styles.rentRow}>
            <span>With 1 House</span>
            <span>{formatMoney(space.rent[1])}</span>
          </div>
          <div className={styles.rentRow}>
            <span>With 2 Houses</span>
            <span>{formatMoney(space.rent[2])}</span>
          </div>
          <div className={styles.rentRow}>
            <span>With 3 Houses</span>
            <span>{formatMoney(space.rent[3])}</span>
          </div>
          <div className={styles.rentRow}>
            <span>With 4 Houses</span>
            <span>{formatMoney(space.rent[4])}</span>
          </div>
          <div className={styles.rentRow}>
            <span>With Hotel</span>
            <span>{formatMoney(space.rent[5])}</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.rentRow}>
            <span>House Cost</span>
            <span>{formatMoney(space.houseCost || 0)}</span>
          </div>
          <div className={styles.rentRow}>
            <span>Mortgage Value</span>
            <span>{formatMoney(space.mortgage || 0)}</span>
          </div>
        </div>
      );
    }

    if (space.type === 'railroad') {
      return (
        <div className={styles.rentTable}>
          <div className={styles.rentRow}>
            <span>1 Railroad</span>
            <span>{formatMoney(RAILROAD_RENTS[0])}</span>
          </div>
          <div className={styles.rentRow}>
            <span>2 Railroads</span>
            <span>{formatMoney(RAILROAD_RENTS[1])}</span>
          </div>
          <div className={styles.rentRow}>
            <span>3 Railroads</span>
            <span>{formatMoney(RAILROAD_RENTS[2])}</span>
          </div>
          <div className={styles.rentRow}>
            <span>4 Railroads</span>
            <span>{formatMoney(RAILROAD_RENTS[3])}</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.rentRow}>
            <span>Mortgage Value</span>
            <span>{formatMoney(space.mortgage || 0)}</span>
          </div>
        </div>
      );
    }

    if (space.type === 'utility') {
      return (
        <div className={styles.rentTable}>
          <div className={styles.rentRow}>
            <span>1 Utility</span>
            <span>{UTILITY_MULTIPLIERS[0]}× dice roll</span>
          </div>
          <div className={styles.rentRow}>
            <span>2 Utilities</span>
            <span>{UTILITY_MULTIPLIERS[1]}× dice roll</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.rentRow}>
            <span>Mortgage Value</span>
            <span>{formatMoney(space.mortgage || 0)}</span>
          </div>
        </div>
      );
    }

    return null;
  };

  const footer = isOwner && (
    <>
      <ModalButton
        variant="secondary"
        onClick={handleMortgage}
        disabled={!propState?.isMortgaged && propState?.houses > 0}
      >
        {propState?.isMortgaged ? 'Unmortgage' : 'Mortgage'}
      </ModalButton>
      <ModalButton variant="primary" onClick={handleClose}>
        Close
      </ModalButton>
    </>
  );

  return (
    <Modal
      isOpen={true}
      onClose={handleClose}
      title={space.name}
      footer={footer}
    >
      <div className={styles.card}>
        {space.colorGroup && (
          <div
            className={styles.colorBanner}
            style={{ backgroundColor: COLOR_GROUP_CSS[space.colorGroup] }}
          />
        )}

        <div className={styles.price}>
          {formatMoney(space.price || 0)}
        </div>

        {owner && (
          <div className={styles.ownerBadge} style={{ borderColor: owner.color }}>
            Owned by {owner.name}
          </div>
        )}

        {propState?.isMortgaged && (
          <div className={styles.mortgagedBadge}>MORTGAGED</div>
        )}

        {propState?.houses > 0 && (
          <div className={styles.buildingBadge}>
            {propState.houses === 5 ? '🏨 Hotel' : `🏠 ${propState.houses} House${propState.houses > 1 ? 's' : ''}`}
          </div>
        )}

        {playerHasMonopoly && !propState?.isMortgaged && (
          <div className={styles.monopolyBadge}>Monopoly</div>
        )}

        {renderRentTable()}
      </div>
    </Modal>
  );
}
