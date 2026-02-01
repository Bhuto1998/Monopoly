import { Player, PropertyState } from '../../store/types';
import { boardSpaces } from '../../data/boardSpaces';
import { COLOR_GROUP_CSS, PLAYER_TOKENS } from '../../data/constants';
import { formatMoney } from '../../utils/helpers';
import styles from './PlayerPanel.module.css';

interface PlayerPanelProps {
  player: Player;
  isActive: boolean;
  properties: Record<number, PropertyState>;
  onClick?: () => void;
}

export default function PlayerPanel({ player, isActive, properties, onClick }: PlayerPanelProps) {
  const getStatusText = () => {
    if (player.isBankrupt) return 'Bankrupt';
    if (player.inJail) return `In Jail (Turn ${player.jailTurns + 1}/3)`;
    return isActive ? 'Current Turn' : '';
  };

  const renderPropertyChip = (propId: number) => {
    const space = boardSpaces[propId];
    const propState = properties[propId];

    if (!space) return null;

    let backgroundColor = 'var(--bg-hover)';
    let typeClass = '';

    if (space.colorGroup) {
      backgroundColor = COLOR_GROUP_CSS[space.colorGroup];
    } else if (space.type === 'railroad') {
      typeClass = styles.railroad;
    } else if (space.type === 'utility') {
      typeClass = styles.utility;
    }

    return (
      <div
        key={propId}
        className={`${styles.propertyChip} ${typeClass} ${propState?.isMortgaged ? styles.mortgaged : ''}`}
        style={{ backgroundColor }}
        title={space.name}
      >
        {propState && propState.houses > 0 && (
          <span className={`${styles.houseIndicator} ${propState.houses === 5 ? styles.hotel : ''}`}>
            {propState.houses === 5 ? 'H' : propState.houses}
          </span>
        )}
      </div>
    );
  };

  return (
    <div
      className={`${styles.panel} ${isActive ? styles.active : ''} ${player.isBankrupt ? styles.bankrupt : ''}`}
      style={{ '--player-color': player.color } as React.CSSProperties}
      onClick={onClick}
    >
      <div className={styles.header}>
        <div className={styles.avatar} style={{ backgroundColor: player.color }}>
          {PLAYER_TOKENS[player.id]}
        </div>
        <div className={styles.info}>
          <div className={styles.name}>{player.name}</div>
          <div className={`${styles.status} ${player.inJail ? styles.inJail : ''}`}>
            {getStatusText()}
          </div>
        </div>
        <div className={styles.money}>{formatMoney(player.money)}</div>
      </div>

      <div className={styles.divider} />

      <div className={styles.propertiesLabel}>Properties</div>
      <div className={styles.properties}>
        {player.properties.length > 0 ? (
          player.properties.map(propId => renderPropertyChip(propId))
        ) : (
          <span className={styles.noProperties}>None</span>
        )}
      </div>

      {player.getOutOfJailCards > 0 && (
        <div className={styles.extras}>
          <span className={`${styles.extraBadge} ${styles.jailCard}`}>
            🎫 Get Out of Jail ×{player.getOutOfJailCards}
          </span>
        </div>
      )}

      {player.isBankrupt && (
        <div className={styles.bankruptBadge}>Bankrupt</div>
      )}
    </div>
  );
}
