import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../store/gameStore';
import { PLAYER_COLORS } from '../../data/constants';
import styles from './StartScreen.module.css';

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 6;

export default function StartScreen() {
  const [playerNames, setPlayerNames] = useState<string[]>(['', '']);
  const initializeGame = useGameStore(state => state.initializeGame);

  const addPlayer = () => {
    if (playerNames.length < MAX_PLAYERS) {
      setPlayerNames([...playerNames, '']);
    }
  };

  const removePlayer = (index: number) => {
    if (playerNames.length > MIN_PLAYERS) {
      setPlayerNames(playerNames.filter((_, i) => i !== index));
    }
  };

  const updatePlayerName = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const canStart = playerNames.filter(name => name.trim()).length >= MIN_PLAYERS;

  const handleStart = () => {
    const names = playerNames.map((name, i) =>
      name.trim() || `Player ${i + 1}`
    );
    initializeGame(names);
  };

  return (
    <div className={styles.container}>
      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        MONOPOLY
      </motion.h1>
      <motion.p
        className={styles.subtitle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        The Classic Property Trading Game
      </motion.p>

      <motion.div
        className={styles.card}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <h2 className={styles.cardTitle}>Set Up Players</h2>

        <div className={styles.playerInputs}>
          {playerNames.map((name, index) => (
            <motion.div
              key={index}
              className={styles.playerRow}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <div
                className={styles.playerNumber}
                style={{ backgroundColor: PLAYER_COLORS[index] }}
              >
                {index + 1}
              </div>
              <input
                type="text"
                className={styles.playerInput}
                placeholder={`Player ${index + 1}`}
                value={name}
                onChange={(e) => updatePlayerName(index, e.target.value)}
                maxLength={20}
              />
              <button
                className={styles.removeBtn}
                onClick={() => removePlayer(index)}
                disabled={playerNames.length <= MIN_PLAYERS}
              >
                ×
              </button>
            </motion.div>
          ))}
        </div>

        {playerNames.length < MAX_PLAYERS && (
          <button className={styles.addPlayerBtn} onClick={addPlayer}>
            + Add Player
          </button>
        )}

        <motion.button
          className={styles.startBtn}
          onClick={handleStart}
          disabled={!canStart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Start Game
        </motion.button>
      </motion.div>

      <motion.p
        className={styles.rules}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Roll the dice, buy properties, collect rent, and bankrupt your opponents to win!
      </motion.p>
    </div>
  );
}
