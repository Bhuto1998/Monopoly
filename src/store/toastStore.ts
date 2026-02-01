import { create } from 'zustand';
import { ToastData } from '../components/Toast/Toast';

interface ToastState {
  toasts: ToastData[];
  addToast: (toast: Omit<ToastData, 'id'>) => void;
  removeToast: (id: number) => void;
}

let toastId = 0;

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],

  addToast: (toast) => {
    const newToast: ToastData = {
      ...toast,
      id: ++toastId,
    };
    set((state) => ({
      toasts: [...state.toasts.slice(-4), newToast], // Keep max 5 toasts
    }));
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },
}));

// Helper functions for common toast types
export const showRollToast = (playerName: string, roll: [number, number], playerColor?: string) => {
  const total = roll[0] + roll[1];
  const isDoubles = roll[0] === roll[1];
  useToastStore.getState().addToast({
    type: 'roll',
    icon: '🎲',
    title: isDoubles ? 'Doubles!' : 'Dice Roll',
    message: `${playerName} rolled ${roll[0]} + ${roll[1]} = ${total}${isDoubles ? ' ✨' : ''}`,
    playerColor,
  });
};

export const showMoveToast = (playerName: string, spaceName: string, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'system',
    icon: '📍',
    title: 'Moved',
    message: `${playerName} landed on ${spaceName}`,
    playerColor,
  });
};

export const showBuyToast = (playerName: string, propertyName: string, price: number, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'property',
    icon: '🏠',
    title: 'Property Purchased!',
    message: `${playerName} bought ${propertyName}`,
    amount: -price,
    playerColor,
  });
};

export const showRentToast = (payerName: string, ownerName: string, amount: number, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'money',
    icon: '💰',
    title: 'Rent Paid',
    message: `${payerName} paid rent to ${ownerName}`,
    amount: -amount,
    playerColor,
  });
};

export const showMoneyToast = (playerName: string, reason: string, amount: number, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'money',
    icon: amount >= 0 ? '💵' : '💸',
    title: amount >= 0 ? 'Money Received' : 'Money Paid',
    message: `${playerName} ${reason}`,
    amount,
    playerColor,
  });
};

export const showJailToast = (playerName: string, message: string, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'jail',
    icon: '⛓️',
    title: 'Jail',
    message: `${playerName} ${message}`,
    playerColor,
  });
};

export const showCardToast = (playerName: string, cardType: string, cardText: string, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'card',
    icon: cardType === 'chance' ? '❓' : '💰',
    title: cardType === 'chance' ? 'Chance!' : 'Community Chest!',
    message: `${playerName}: ${cardText}`,
    playerColor,
  });
};

export const showBuildToast = (playerName: string, building: string, propertyName: string, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'property',
    icon: building === 'hotel' ? '🏨' : '🏠',
    title: `${building === 'hotel' ? 'Hotel' : 'House'} Built!`,
    message: `${playerName} built a ${building} on ${propertyName}`,
    playerColor,
  });
};

export const showTurnToast = (playerName: string, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'system',
    icon: '👤',
    title: 'Next Turn',
    message: `${playerName}'s turn`,
    playerColor,
  });
};

export const showWinToast = (playerName: string, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'system',
    icon: '🏆',
    title: 'Game Over!',
    message: `${playerName} wins the game!`,
    playerColor,
  });
};

export const showBankruptToast = (playerName: string, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'danger',
    icon: '💔',
    title: 'Bankruptcy!',
    message: `${playerName} is bankrupt and out of the game`,
    playerColor,
  });
};

export const showAuctionToast = (propertyName: string) => {
  useToastStore.getState().addToast({
    type: 'system',
    icon: '🔨',
    title: 'Auction Started!',
    message: `${propertyName} is up for auction`,
  });
};

export const showPassGoToast = (playerName: string, playerColor?: string) => {
  useToastStore.getState().addToast({
    type: 'money',
    icon: '🎉',
    title: 'Passed GO!',
    message: `${playerName} collected salary`,
    amount: 200,
    playerColor,
  });
};
