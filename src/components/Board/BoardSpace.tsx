import { BoardSpace as BoardSpaceType, PropertyState, Player } from '../../store/types';
import { COLOR_GROUP_CSS } from '../../data/constants';
import { getShortPropertyName } from '../../utils/helpers';
import Token, { TokenContainer } from '../Token/Token';
import styles from './BoardSpace.module.css';

interface BoardSpaceProps {
  space: BoardSpaceType;
  propertyState?: PropertyState;
  players: Player[];
  currentPlayerId: number;
  orientation: 'top' | 'bottom' | 'left' | 'right';
  onClick: () => void;
}

export default function BoardSpace({
  space,
  propertyState,
  players,
  currentPlayerId,
  orientation,
  onClick,
}: BoardSpaceProps) {
  const playersOnSpace = players.filter(p => p.position === space.id && !p.isBankrupt);
  const isCorner = [0, 10, 20, 30].includes(space.id);
  const owner = propertyState?.ownerId !== null && propertyState?.ownerId !== undefined
    ? players[propertyState.ownerId]
    : null;

  const getSpaceIcon = () => {
    switch (space.type) {
      case 'go': return '→';
      case 'jail': return null;
      case 'free_parking': return '🅿️';
      case 'go_to_jail': return '👮';
      case 'chance': return '❓';
      case 'community_chest': return '💰';
      case 'railroad': return '🚂';
      case 'utility':
        return space.name.includes('Electric') ? '💡' : '💧';
      case 'tax':
        return space.name.includes('Income') ? '💵' : '💎';
      default: return null;
    }
  };

  const renderHouses = () => {
    if (!propertyState || propertyState.houses === 0) return null;

    if (propertyState.houses === 5) {
      return (
        <div className={styles.houses}>
          <div className={styles.hotel} />
        </div>
      );
    }

    return (
      <div className={styles.houses}>
        {Array.from({ length: propertyState.houses }).map((_, i) => (
          <div key={i} className={styles.house} />
        ))}
      </div>
    );
  };

  const renderContent = () => {
    if (space.type === 'jail') {
      return (
        <div className={styles.jailWrapper}>
          <div className={styles.jailVisiting}>
            <span>JUST<br/>VISITING</span>
          </div>
          <div className={styles.jailCell}>
            <div className={styles.jailBars}>
              <div className={styles.bar} />
              <div className={styles.bar} />
              <div className={styles.bar} />
              <div className={styles.bar} />
            </div>
            <span className={styles.jailLabel}>IN JAIL</span>
          </div>
          <TokenContainer>
            {playersOnSpace.map(player => (
              <Token
                key={player.id}
                playerId={player.id}
                color={player.color}
                isCurrent={player.id === currentPlayerId}
              />
            ))}
          </TokenContainer>
        </div>
      );
    }

    const icon = getSpaceIcon();

    return (
      <>
        {space.colorGroup && (
          <div
            className={styles.colorBar}
            style={{ backgroundColor: COLOR_GROUP_CSS[space.colorGroup] }}
          />
        )}
        <div className={styles.content}>
          {icon && <span className={styles.icon}>{icon}</span>}
          <span className={styles.name}>
            {getShortPropertyName(space.name)}
          </span>
          {space.price && <span className={styles.price}>${space.price}</span>}
          {owner && (
            <div
              className={styles.ownerDot}
              style={{ backgroundColor: owner.color }}
            />
          )}
          {renderHouses()}
          {propertyState?.isMortgaged && (
            <div className={styles.mortgaged}>
              <span className={styles.mortgagedText}>MORTGAGED</span>
            </div>
          )}
          <TokenContainer>
            {playersOnSpace.map(player => (
              <Token
                key={player.id}
                playerId={player.id}
                color={player.color}
                isCurrent={player.id === currentPlayerId}
              />
            ))}
          </TokenContainer>
        </div>
      </>
    );
  };

  const typeClass = space.type.replace(/_/g, '');

  return (
    <div
      className={`
        ${styles.space}
        ${styles[orientation]}
        ${isCorner ? styles.corner : ''}
        ${styles[typeClass] || ''}
      `}
      onClick={onClick}
    >
      {renderContent()}
    </div>
  );
}
