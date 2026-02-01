import { Card } from '../store/types';

export const chanceCards: Card[] = [
  {
    id: 1,
    type: 'chance',
    text: 'Advance to Boardwalk',
    action: { type: 'move', position: 39 }
  },
  {
    id: 2,
    type: 'chance',
    text: 'Advance to Go (Collect $200)',
    action: { type: 'advance_to_go' }
  },
  {
    id: 3,
    type: 'chance',
    text: 'Advance to Illinois Avenue. If you pass Go, collect $200',
    action: { type: 'move', position: 24 }
  },
  {
    id: 4,
    type: 'chance',
    text: 'Advance to St. Charles Place. If you pass Go, collect $200',
    action: { type: 'move', position: 11 }
  },
  {
    id: 5,
    type: 'chance',
    text: 'Advance to the nearest Railroad. If unowned, you may buy it. If owned, pay owner twice the rental.',
    action: { type: 'move_nearest', spaceType: 'railroad' }
  },
  {
    id: 6,
    type: 'chance',
    text: 'Advance to the nearest Railroad. If unowned, you may buy it. If owned, pay owner twice the rental.',
    action: { type: 'move_nearest', spaceType: 'railroad' }
  },
  {
    id: 7,
    type: 'chance',
    text: 'Advance token to nearest Utility. If unowned, you may buy it. If owned, throw dice and pay owner 10 times amount thrown.',
    action: { type: 'move_nearest', spaceType: 'utility' }
  },
  {
    id: 8,
    type: 'chance',
    text: 'Bank pays you dividend of $50',
    action: { type: 'collect', amount: 50 }
  },
  {
    id: 9,
    type: 'chance',
    text: 'Get Out of Jail Free',
    action: { type: 'get_out_of_jail' }
  },
  {
    id: 10,
    type: 'chance',
    text: 'Go Back 3 Spaces',
    action: { type: 'move_back', spaces: 3 }
  },
  {
    id: 11,
    type: 'chance',
    text: 'Go to Jail. Go directly to Jail, do not pass Go, do not collect $200',
    action: { type: 'jail' }
  },
  {
    id: 12,
    type: 'chance',
    text: 'Make general repairs on all your property. For each house pay $25, for each hotel pay $100',
    action: { type: 'repairs', houseAmount: 25, hotelAmount: 100 }
  },
  {
    id: 13,
    type: 'chance',
    text: 'Speeding fine $15',
    action: { type: 'pay', amount: 15 }
  },
  {
    id: 14,
    type: 'chance',
    text: 'Take a trip to Reading Railroad. If you pass Go, collect $200',
    action: { type: 'move', position: 5 }
  },
  {
    id: 15,
    type: 'chance',
    text: 'You have been elected Chairman of the Board. Pay each player $50',
    action: { type: 'pay_each_player', amount: 50 }
  },
  {
    id: 16,
    type: 'chance',
    text: 'Your building loan matures. Collect $150',
    action: { type: 'collect', amount: 150 }
  }
];

export const communityChestCards: Card[] = [
  {
    id: 101,
    type: 'community_chest',
    text: 'Advance to Go (Collect $200)',
    action: { type: 'advance_to_go' }
  },
  {
    id: 102,
    type: 'community_chest',
    text: 'Bank error in your favor. Collect $200',
    action: { type: 'collect', amount: 200 }
  },
  {
    id: 103,
    type: 'community_chest',
    text: "Doctor's fee. Pay $50",
    action: { type: 'pay', amount: 50 }
  },
  {
    id: 104,
    type: 'community_chest',
    text: 'From sale of stock you get $50',
    action: { type: 'collect', amount: 50 }
  },
  {
    id: 105,
    type: 'community_chest',
    text: 'Get Out of Jail Free',
    action: { type: 'get_out_of_jail' }
  },
  {
    id: 106,
    type: 'community_chest',
    text: 'Go to Jail. Go directly to jail, do not pass Go, do not collect $200',
    action: { type: 'jail' }
  },
  {
    id: 107,
    type: 'community_chest',
    text: 'Holiday fund matures. Receive $100',
    action: { type: 'collect', amount: 100 }
  },
  {
    id: 108,
    type: 'community_chest',
    text: 'Income tax refund. Collect $20',
    action: { type: 'collect', amount: 20 }
  },
  {
    id: 109,
    type: 'community_chest',
    text: 'It is your birthday. Collect $10 from every player',
    action: { type: 'collect_from_each', amount: 10 }
  },
  {
    id: 110,
    type: 'community_chest',
    text: 'Life insurance matures. Collect $100',
    action: { type: 'collect', amount: 100 }
  },
  {
    id: 111,
    type: 'community_chest',
    text: 'Pay hospital fees of $100',
    action: { type: 'pay', amount: 100 }
  },
  {
    id: 112,
    type: 'community_chest',
    text: 'Pay school fees of $50',
    action: { type: 'pay', amount: 50 }
  },
  {
    id: 113,
    type: 'community_chest',
    text: 'Receive $25 consultancy fee',
    action: { type: 'collect', amount: 25 }
  },
  {
    id: 114,
    type: 'community_chest',
    text: 'You are assessed for street repair. $40 per house, $115 per hotel',
    action: { type: 'repairs', houseAmount: 40, hotelAmount: 115 }
  },
  {
    id: 115,
    type: 'community_chest',
    text: 'You have won second prize in a beauty contest. Collect $10',
    action: { type: 'collect', amount: 10 }
  },
  {
    id: 116,
    type: 'community_chest',
    text: 'You inherit $100',
    action: { type: 'collect', amount: 100 }
  }
];

export const shuffleCards = (cards: Card[]): Card[] => {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
