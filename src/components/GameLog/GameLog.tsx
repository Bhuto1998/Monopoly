import { useEffect, useRef } from 'react';
import { useGameStore } from '../../store/gameStore';
import styles from './GameLog.module.css';

export default function GameLog() {
  const gameLog = useGameStore(state => state.gameLog);
  const entriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (entriesRef.current) {
      entriesRef.current.scrollTop = entriesRef.current.scrollHeight;
    }
  }, [gameLog]);

  const recentEntries = gameLog.slice(-20);

  return (
    <div className={styles.container}>
      <div className={styles.title}>Game Log</div>
      <div className={styles.entries} ref={entriesRef}>
        {recentEntries.length > 0 ? (
          recentEntries.map(entry => (
            <div key={entry.id} className={`${styles.entry} ${styles[entry.type]}`}>
              <span className={styles.message}>{entry.message}</span>
            </div>
          ))
        ) : (
          <div className={styles.empty}>No events yet</div>
        )}
      </div>
    </div>
  );
}
