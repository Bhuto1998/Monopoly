import { useGameStore } from './store/gameStore';
import { useToastStore } from './store/toastStore';
import StartScreen from './components/StartScreen/StartScreen';
import Board from './components/Board/Board';
import PlayerPanel from './components/PlayerPanel/PlayerPanel';
import Dice from './components/Dice/Dice';
import ActionPanel from './components/ActionPanel/ActionPanel';
import GameLog from './components/GameLog/GameLog';
import ToastContainer from './components/Toast/Toast';
import PropertyCard from './components/modals/PropertyCard';
import AuctionModal from './components/modals/AuctionModal';
import CardModal from './components/modals/CardModal';
import JailModal from './components/modals/JailModal';
import TradeModal from './components/modals/TradeModal';
import BuildModal from './components/modals/BuildModal';
import BankruptcyModal from './components/modals/BankruptcyModal';
import WinModal from './components/modals/WinModal';
import styles from './App.module.css';

export default function App() {
  const phase = useGameStore(state => state.phase);
  const players = useGameStore(state => state.players);
  const properties = useGameStore(state => state.properties);
  const currentPlayer = useGameStore(state => state.currentPlayer);
  const lastRoll = useGameStore(state => state.lastRoll);
  const activeModal = useGameStore(state => state.activeModal);
  const selectedProperty = useGameStore(state => state.selectedProperty);
  const toasts = useToastStore(state => state.toasts);
  const removeToast = useToastStore(state => state.removeToast);

  if (phase === 'setup') {
    return <StartScreen />;
  }

  const isRolling = phase === 'rolling' || phase === 'moving';

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.logo}>MONOPOLY</h1>
      </header>

      <main className={styles.main}>
        <aside className={styles.leftSidebar}>
          <GameLog />
        </aside>

        <section className={styles.boardSection}>
          <Board />
        </section>

        <aside className={styles.rightSidebar}>
          <div className={styles.playerPanels}>
            {players.map((player, index) => (
              <PlayerPanel
                key={player.id}
                player={player}
                isActive={index === currentPlayer}
                properties={properties}
              />
            ))}
          </div>

          <Dice values={lastRoll} isRolling={isRolling} />

          <ActionPanel />
        </aside>
      </main>

      {/* Toasts */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Modals */}
      {selectedProperty !== null && activeModal === 'property' && <PropertyCard />}
      {activeModal === 'auction' && <AuctionModal />}
      {activeModal === 'card' && <CardModal />}
      {activeModal === 'jail' && <JailModal />}
      {activeModal === 'trade' && <TradeModal />}
      {activeModal === 'build' && <BuildModal />}
      {activeModal === 'bankruptcy' && <BankruptcyModal />}
      {activeModal === 'win' && <WinModal />}
    </div>
  );
}
