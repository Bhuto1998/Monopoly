import { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { boardSpaces } from '../../data/boardSpaces';
import { COLOR_GROUP_CSS } from '../../data/constants';
import { formatMoney } from '../../utils/helpers';
import Modal, { ModalButton } from './Modal';
import styles from './AuctionModal.module.css';

export default function AuctionModal() {
  const auction = useGameStore(state => state.auction);
  const players = useGameStore(state => state.players);
  const placeBid = useGameStore(state => state.placeBid);
  const passBid = useGameStore(state => state.passBid);
  const endAuction = useGameStore(state => state.endAuction);

  const [bidAmount, setBidAmount] = useState(10);

  if (!auction) return null;

  const space = boardSpaces[auction.propertyId];
  const currentBidder = auction.currentBidder !== null ? players[auction.currentBidder] : null;
  const activeBidders = auction.participants.filter(id => !auction.passedPlayers.includes(id));
  const nextBidderId = activeBidders.find(id => id !== auction.currentBidder) ?? activeBidders[0];
  const nextBidder = players[nextBidderId];

  const minBid = auction.currentBid + 1;
  const maxBid = nextBidder?.money || 0;

  const handleBid = () => {
    if (bidAmount >= minBid && bidAmount <= maxBid) {
      placeBid(nextBidderId, bidAmount);
      setBidAmount(bidAmount + 10);
    }
  };

  const handlePass = () => {
    passBid(nextBidderId);
  };

  const handleQuickBid = (amount: number) => {
    const newBid = auction.currentBid + amount;
    if (newBid <= maxBid) {
      placeBid(nextBidderId, newBid);
      setBidAmount(newBid + 10);
    }
  };

  if (activeBidders.length <= 1 && auction.currentBid > 0) {
    return (
      <Modal
        isOpen={true}
        title="Auction Complete!"
        showCloseButton={false}
        footer={
          <ModalButton variant="primary" onClick={endAuction}>
            Continue
          </ModalButton>
        }
      >
        <div className={styles.result}>
          {currentBidder ? (
            <>
              <div className={styles.winner} style={{ color: currentBidder.color }}>
                {currentBidder.name}
              </div>
              <div className={styles.winText}>won the auction for</div>
              <div className={styles.property}>{space.name}</div>
              <div className={styles.winAmount}>{formatMoney(auction.currentBid)}</div>
            </>
          ) : (
            <div className={styles.noWinner}>No one bought {space.name}</div>
          )}
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      isOpen={true}
      title="Property Auction"
      showCloseButton={false}
    >
      <div className={styles.container}>
        <div className={styles.propertyCard}>
          {space.colorGroup && (
            <div
              className={styles.colorBar}
              style={{ backgroundColor: COLOR_GROUP_CSS[space.colorGroup] }}
            />
          )}
          <div className={styles.propertyName}>{space.name}</div>
          <div className={styles.propertyPrice}>Value: {formatMoney(space.price || 0)}</div>
        </div>

        <div className={styles.bidInfo}>
          <div className={styles.currentBid}>
            <span className={styles.bidLabel}>Current Bid</span>
            <span className={styles.bidValue}>
              {auction.currentBid > 0 ? formatMoney(auction.currentBid) : 'No bids'}
            </span>
            {currentBidder && (
              <span className={styles.bidder} style={{ color: currentBidder.color }}>
                by {currentBidder.name}
              </span>
            )}
          </div>
        </div>

        <div className={styles.turnIndicator}>
          <span className={styles.turnLabel}>Now bidding:</span>
          <span className={styles.turnPlayer} style={{ color: nextBidder?.color }}>
            {nextBidder?.name}
          </span>
          <span className={styles.turnMoney}>{formatMoney(nextBidder?.money || 0)}</span>
        </div>

        <div className={styles.bidControls}>
          <div className={styles.quickBids}>
            {[10, 50, 100].map(amount => (
              <button
                key={amount}
                className={styles.quickBid}
                onClick={() => handleQuickBid(amount)}
                disabled={auction.currentBid + amount > maxBid}
              >
                +${amount}
              </button>
            ))}
          </div>

          <div className={styles.customBid}>
            <input
              type="number"
              className={styles.bidInput}
              value={bidAmount}
              onChange={(e) => setBidAmount(Math.max(minBid, parseInt(e.target.value) || minBid))}
              min={minBid}
              max={maxBid}
            />
            <ModalButton
              variant="primary"
              onClick={handleBid}
              disabled={bidAmount < minBid || bidAmount > maxBid}
            >
              Bid {formatMoney(bidAmount)}
            </ModalButton>
          </div>

          <ModalButton variant="danger" onClick={handlePass}>
            Pass
          </ModalButton>
        </div>

        <div className={styles.participants}>
          {players.map(player => {
            const hasPassed = auction.passedPlayers.includes(player.id);
            const isCurrentBidder = player.id === auction.currentBidder;
            return (
              <div
                key={player.id}
                className={`${styles.participant} ${hasPassed ? styles.passed : ''} ${isCurrentBidder ? styles.leading : ''}`}
                style={{ borderColor: player.color }}
              >
                <span className={styles.participantName}>{player.name}</span>
                {hasPassed && <span className={styles.passedBadge}>Passed</span>}
                {isCurrentBidder && <span className={styles.leadingBadge}>Leading</span>}
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
