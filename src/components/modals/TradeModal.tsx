import { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { boardSpaces } from '../../data/boardSpaces';
import { COLOR_GROUP_CSS } from '../../data/constants';
import { formatMoney } from '../../utils/helpers';
import Modal, { ModalButton } from './Modal';
import styles from './TradeModal.module.css';

export default function TradeModal() {
  const players = useGameStore(state => state.players);
  const currentPlayer = useGameStore(state => state.currentPlayer);
  const properties = useGameStore(state => state.properties);
  const trade = useGameStore(state => state.trade);
  const initiateTrade = useGameStore(state => state.initiateTrade);
  const updateTrade = useGameStore(state => state.updateTrade);
  const acceptTrade = useGameStore(state => state.acceptTrade);
  const declineTrade = useGameStore(state => state.declineTrade);
  const setActiveModal = useGameStore(state => state.setActiveModal);

  const [selectedPartner, setSelectedPartner] = useState<number | null>(null);

  const otherPlayers = players.filter(p => p.id !== currentPlayer && !p.isBankrupt);

  if (!trade && selectedPartner === null) {
    return (
      <Modal
        isOpen={true}
        onClose={() => setActiveModal(null)}
        title="Select Trade Partner"
      >
        <div className={styles.partnerList}>
          {otherPlayers.map(p => (
            <button
              key={p.id}
              className={styles.partnerOption}
              onClick={() => {
                setSelectedPartner(p.id);
                initiateTrade(currentPlayer, p.id);
              }}
              style={{ borderColor: p.color }}
            >
              <span className={styles.partnerName}>{p.name}</span>
              <span className={styles.partnerMoney}>{formatMoney(p.money)}</span>
              <span className={styles.partnerProps}>{p.properties.length} properties</span>
            </button>
          ))}
        </div>
      </Modal>
    );
  }

  if (!trade) return null;

  const fromPlayer = players[trade.fromPlayer];
  const toPlayer = players[trade.toPlayer];

  const toggleProperty = (propId: number, isOffer: boolean) => {
    if (isOffer) {
      const newOffer = trade.offerProperties.includes(propId)
        ? trade.offerProperties.filter(id => id !== propId)
        : [...trade.offerProperties, propId];
      updateTrade({ offerProperties: newOffer });
    } else {
      const newRequest = trade.requestProperties.includes(propId)
        ? trade.requestProperties.filter(id => id !== propId)
        : [...trade.requestProperties, propId];
      updateTrade({ requestProperties: newRequest });
    }
  };

  const renderPropertyChip = (propId: number, isOffer: boolean) => {
    const space = boardSpaces[propId];
    const propState = properties[propId];
    const isSelected = isOffer
      ? trade.offerProperties.includes(propId)
      : trade.requestProperties.includes(propId);

    if (propState?.houses > 0) return null;

    let bgColor = 'var(--bg-hover)';
    if (space.colorGroup) {
      bgColor = COLOR_GROUP_CSS[space.colorGroup];
    }

    return (
      <button
        key={propId}
        className={`${styles.propertyChip} ${isSelected ? styles.selected : ''} ${propState?.isMortgaged ? styles.mortgaged : ''}`}
        onClick={() => toggleProperty(propId, isOffer)}
        title={`${space.name}${propState?.isMortgaged ? ' (Mortgaged)' : ''}`}
      >
        <span className={styles.propColor} style={{ backgroundColor: bgColor }} />
        <span className={styles.propName}>{space.name}</span>
      </button>
    );
  };

  const isValidTrade = (
    trade.offerMoney > 0 ||
    trade.requestMoney > 0 ||
    trade.offerProperties.length > 0 ||
    trade.requestProperties.length > 0
  ) && trade.offerMoney <= fromPlayer.money && trade.requestMoney <= toPlayer.money;

  return (
    <Modal
      isOpen={true}
      onClose={declineTrade}
      title="Trade"
      footer={
        <>
          <ModalButton variant="secondary" onClick={declineTrade}>
            Cancel
          </ModalButton>
          <ModalButton variant="primary" onClick={acceptTrade} disabled={!isValidTrade}>
            Complete Trade
          </ModalButton>
        </>
      }
    >
      <div className={styles.container}>
        <div className={styles.tradeColumn}>
          <div className={styles.columnHeader} style={{ color: fromPlayer.color }}>
            {fromPlayer.name} Offers
          </div>

          <div className={styles.section}>
            <label className={styles.label}>Money</label>
            <input
              type="number"
              className={styles.moneyInput}
              value={trade.offerMoney}
              onChange={(e) => updateTrade({ offerMoney: Math.max(0, parseInt(e.target.value) || 0) })}
              min={0}
              max={fromPlayer.money}
            />
            <span className={styles.maxMoney}>Max: {formatMoney(fromPlayer.money)}</span>
          </div>

          <div className={styles.section}>
            <label className={styles.label}>Properties</label>
            <div className={styles.propertyList}>
              {fromPlayer.properties.map(propId => renderPropertyChip(propId, true))}
              {fromPlayer.properties.length === 0 && (
                <span className={styles.noProps}>No properties</span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.divider}>
          <span className={styles.arrow}>⇄</span>
        </div>

        <div className={styles.tradeColumn}>
          <div className={styles.columnHeader} style={{ color: toPlayer.color }}>
            {toPlayer.name} Gives
          </div>

          <div className={styles.section}>
            <label className={styles.label}>Money</label>
            <input
              type="number"
              className={styles.moneyInput}
              value={trade.requestMoney}
              onChange={(e) => updateTrade({ requestMoney: Math.max(0, parseInt(e.target.value) || 0) })}
              min={0}
              max={toPlayer.money}
            />
            <span className={styles.maxMoney}>Max: {formatMoney(toPlayer.money)}</span>
          </div>

          <div className={styles.section}>
            <label className={styles.label}>Properties</label>
            <div className={styles.propertyList}>
              {toPlayer.properties.map(propId => renderPropertyChip(propId, false))}
              {toPlayer.properties.length === 0 && (
                <span className={styles.noProps}>No properties</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
