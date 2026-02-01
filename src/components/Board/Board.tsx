import { useGameStore } from '../../store/gameStore';
import { boardSpaces } from '../../data/boardSpaces';
import BoardSpace from './BoardSpace';
import styles from './Board.module.css';

export default function Board() {
  const players = useGameStore(state => state.players);
  const properties = useGameStore(state => state.properties);
  const currentPlayer = useGameStore(state => state.currentPlayer);
  const setSelectedProperty = useGameStore(state => state.setSelectedProperty);

  const getOrientation = (spaceId: number): 'top' | 'bottom' | 'left' | 'right' => {
    if (spaceId >= 0 && spaceId <= 10) return 'bottom';
    if (spaceId >= 11 && spaceId <= 19) return 'left';
    if (spaceId >= 20 && spaceId <= 30) return 'top';
    return 'right';
  };

  const handleSpaceClick = (spaceId: number) => {
    const space = boardSpaces[spaceId];
    if (space.type === 'property' || space.type === 'railroad' || space.type === 'utility') {
      setSelectedProperty(spaceId);
    }
  };

  return (
    <div className={styles.boardContainer}>
      <div className={styles.board}>
        {boardSpaces.map(space => (
          <div
            key={space.id}
            className={styles[`space${space.id}`]}
          >
            <BoardSpace
              space={space}
              propertyState={properties[space.id]}
              players={players}
              currentPlayerId={currentPlayer}
              orientation={getOrientation(space.id)}
              onClick={() => handleSpaceClick(space.id)}
            />
          </div>
        ))}
        <div className={styles.center}>
          <div className={styles.centerDecor} />
          <h1 className={styles.centerLogo}>MONOPOLY</h1>
          <p className={styles.centerSubtext}>Property Trading Game</p>
        </div>
      </div>
    </div>
  );
}
