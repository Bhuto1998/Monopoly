import { create } from 'zustand';
import { GameState, GameActions, Player, PropertyState, LogEntry, ModalType } from './types';
import { boardSpaces } from '../data/boardSpaces';
import { chanceCards, communityChestCards, shuffleCards } from '../data/cards';
import {
  STARTING_MONEY,
  GO_SALARY,
  JAIL_FINE,
  MAX_JAIL_TURNS,
  TOTAL_HOUSES,
  TOTAL_HOTELS,
  JAIL_POSITION,
  PLAYER_COLORS,
} from '../data/constants';
import {
  rollDice as rollDiceUtil,
  isDoubles,
  getDiceTotal,
  getNextPosition,
  passedGo,
  generateId,
} from '../utils/helpers';
import {
  calculateRent,
  getNearestRailroad,
  getNearestUtility,
  getRepairCost,
  canBuildOnProperty,
  canSellHouse,
} from '../utils/gameLogic';
import {
  showRollToast,
  showMoveToast,
  showBuyToast,
  showRentToast,
  showMoneyToast,
  showJailToast,
  showCardToast,
  showBuildToast,
  showTurnToast,
  showWinToast,
  showBankruptToast,
  showAuctionToast,
  showPassGoToast,
} from './toastStore';

const initialState: GameState = {
  phase: 'setup',
  currentPlayer: 0,
  doublesCount: 0,
  lastRoll: null,
  players: [],
  properties: {},
  availableHouses: TOTAL_HOUSES,
  availableHotels: TOTAL_HOTELS,
  chanceCards: [],
  communityChestCards: [],
  drawnCard: null,
  selectedProperty: null,
  activeModal: null,
  auction: null,
  trade: null,
  gameLog: [],
  winner: null,
};

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  ...initialState,

  initializeGame: (playerNames: string[]) => {
    const players: Player[] = playerNames.map((name, index) => ({
      id: index,
      name,
      money: STARTING_MONEY,
      position: 0,
      properties: [],
      inJail: false,
      jailTurns: 0,
      getOutOfJailCards: 0,
      isBankrupt: false,
      color: PLAYER_COLORS[index],
    }));

    const properties: Record<number, PropertyState> = {};
    boardSpaces.forEach(space => {
      if (space.type === 'property' || space.type === 'railroad' || space.type === 'utility') {
        properties[space.id] = {
          ownerId: null,
          houses: 0,
          isMortgaged: false,
        };
      }
    });

    set({
      ...initialState,
      phase: 'rolling',
      players,
      properties,
      chanceCards: shuffleCards(chanceCards),
      communityChestCards: shuffleCards(communityChestCards),
      gameLog: [{
        id: generateId(),
        timestamp: Date.now(),
        message: 'Game started!',
        type: 'system',
      }],
    });
  },

  addLogEntry: (message: string, type: LogEntry['type']) => {
    set(state => ({
      gameLog: [
        ...state.gameLog,
        {
          id: generateId(),
          timestamp: Date.now(),
          message,
          type,
        },
      ].slice(-50),
    }));
  },

  rollDice: () => {
    const state = get();
    const player = state.players[state.currentPlayer];

    if (player.inJail) {
      get().tryRollForJail();
      return;
    }

    const roll = rollDiceUtil();
    const doubles = isDoubles(roll);
    const total = getDiceTotal(roll);
    const newDoublesCount = doubles ? state.doublesCount + 1 : 0;

    get().addLogEntry(`${player.name} rolled ${roll[0]} and ${roll[1]} (${total})`, 'info');
    showRollToast(player.name, roll, player.color);

    if (newDoublesCount >= 3) {
      get().addLogEntry(`${player.name} rolled 3 doubles and goes to jail!`, 'jail');
      showJailToast(player.name, 'rolled 3 doubles and goes to jail!', player.color);
      set(state => ({
        lastRoll: roll,
        doublesCount: 0,
        players: state.players.map((p, i) =>
          i === state.currentPlayer
            ? { ...p, position: JAIL_POSITION, inJail: true, jailTurns: 0 }
            : p
        ),
        phase: 'rolling',
      }));
      get().endTurn();
      return;
    }

    set({ lastRoll: roll, doublesCount: newDoublesCount, phase: 'moving' });

    const newPosition = getNextPosition(player.position, total);
    get().movePlayerToPosition(state.currentPlayer, newPosition, passedGo(player.position, newPosition));
  },

  movePlayer: (playerId: number, spaces: number) => {
    const state = get();
    const player = state.players[playerId];
    const newPosition = getNextPosition(player.position, spaces);
    const collecting = passedGo(player.position, newPosition);
    get().movePlayerToPosition(playerId, newPosition, collecting);
  },

  movePlayerToPosition: (playerId: number, position: number, collectGo = false) => {
    const state = get();
    const player = state.players[playerId];

    let newMoney = player.money;
    if (collectGo) {
      newMoney += GO_SALARY;
      get().addLogEntry(`${player.name} passed GO and collected $${GO_SALARY}`, 'money');
      showPassGoToast(player.name, player.color);
    }

    set(state => ({
      players: state.players.map((p, i) =>
        i === playerId ? { ...p, position, money: newMoney } : p
      ),
    }));

    get().handleLanding(position);
  },

  handleLanding: (position: number) => {
    const state = get();
    const space = boardSpaces[position];
    const player = state.players[state.currentPlayer];

    get().addLogEntry(`${player.name} landed on ${space.name}`, 'info');
    showMoveToast(player.name, space.name, player.color);

    switch (space.type) {
      case 'property':
      case 'railroad':
      case 'utility': {
        const propState = state.properties[position];
        if (propState.ownerId === null) {
          set({ phase: 'buying', selectedProperty: position });
        } else if (propState.ownerId !== player.id && !propState.isMortgaged) {
          set({ phase: 'paying_rent', selectedProperty: position });
          get().payRent();
        } else {
          set({ phase: 'landed' });
        }
        break;
      }
      case 'tax': {
        const taxAmount = space.taxAmount || 0;
        get().addLogEntry(`${player.name} pays $${taxAmount} tax`, 'money');
        showMoneyToast(player.name, 'paid tax', -taxAmount, player.color);
        set(state => ({
          players: state.players.map((p, i) =>
            i === state.currentPlayer ? { ...p, money: p.money - taxAmount } : p
          ),
          phase: 'landed',
        }));
        get().checkBankruptcy();
        break;
      }
      case 'chance':
        get().drawCard('chance');
        break;
      case 'community_chest':
        get().drawCard('community_chest');
        break;
      case 'go_to_jail':
        get().addLogEntry(`${player.name} is sent to jail!`, 'jail');
        showJailToast(player.name, 'is sent to jail!', player.color);
        set(state => ({
          players: state.players.map((p, i) =>
            i === state.currentPlayer
              ? { ...p, position: JAIL_POSITION, inJail: true, jailTurns: 0 }
              : p
          ),
          doublesCount: 0,
          phase: 'landed',
        }));
        break;
      default:
        set({ phase: 'landed' });
    }
  },

  buyProperty: () => {
    const state = get();
    const player = state.players[state.currentPlayer];
    const space = boardSpaces[state.selectedProperty!];

    if (player.money < (space.price || 0)) {
      get().addLogEntry(`${player.name} cannot afford ${space.name}`, 'info');
      return;
    }

    get().addLogEntry(`${player.name} bought ${space.name} for $${space.price}`, 'property');
    showBuyToast(player.name, space.name, space.price || 0, player.color);

    set(state => ({
      players: state.players.map((p, i) =>
        i === state.currentPlayer
          ? {
              ...p,
              money: p.money - (space.price || 0),
              properties: [...p.properties, space.id],
            }
          : p
      ),
      properties: {
        ...state.properties,
        [space.id]: {
          ...state.properties[space.id],
          ownerId: state.currentPlayer,
        },
      },
      phase: 'landed',
      selectedProperty: null,
    }));
  },

  declineProperty: () => {
    get().startAuction();
  },

  startAuction: () => {
    const state = get();
    const propertyId = state.selectedProperty!;
    const activePlayers = state.players
      .filter(p => !p.isBankrupt)
      .map(p => p.id);

    const space = boardSpaces[propertyId];
    showAuctionToast(space.name);

    set({
      phase: 'auction',
      activeModal: 'auction',
      auction: {
        propertyId,
        currentBid: 0,
        currentBidder: null,
        participants: activePlayers,
        passedPlayers: [],
      },
    });
  },

  placeBid: (playerId: number, amount: number) => {
    const state = get();
    if (!state.auction) return;

    const player = state.players[playerId];
    if (amount > player.money) return;

    get().addLogEntry(`${player.name} bids $${amount}`, 'info');

    set(state => ({
      auction: state.auction
        ? {
            ...state.auction,
            currentBid: amount,
            currentBidder: playerId,
          }
        : null,
    }));
  },

  passBid: (playerId: number) => {
    const state = get();
    if (!state.auction) return;

    const player = state.players[playerId];
    get().addLogEntry(`${player.name} passes`, 'info');

    const newPassedPlayers = [...state.auction.passedPlayers, playerId];
    const remainingBidders = state.auction.participants.filter(
      id => !newPassedPlayers.includes(id)
    );

    if (remainingBidders.length <= 1) {
      get().endAuction();
    } else {
      set(state => ({
        auction: state.auction
          ? { ...state.auction, passedPlayers: newPassedPlayers }
          : null,
      }));
    }
  },

  endAuction: () => {
    const state = get();
    if (!state.auction) return;

    const { propertyId, currentBid, currentBidder } = state.auction;
    const space = boardSpaces[propertyId];

    if (currentBidder !== null && currentBid > 0) {
      const winner = state.players[currentBidder];
      get().addLogEntry(`${winner.name} won the auction for ${space.name} at $${currentBid}`, 'property');
      showBuyToast(winner.name, space.name, currentBid, winner.color);

      set(state => ({
        players: state.players.map((p, i) =>
          i === currentBidder
            ? {
                ...p,
                money: p.money - currentBid,
                properties: [...p.properties, propertyId],
              }
            : p
        ),
        properties: {
          ...state.properties,
          [propertyId]: {
            ...state.properties[propertyId],
            ownerId: currentBidder,
          },
        },
      }));
    } else {
      get().addLogEntry(`No one bought ${space.name}`, 'info');
    }

    set({
      auction: null,
      activeModal: null,
      selectedProperty: null,
      phase: 'landed',
    });
  },

  payRent: () => {
    const state = get();
    const player = state.players[state.currentPlayer];
    const space = boardSpaces[state.selectedProperty!];
    const propState = state.properties[space.id];
    const owner = state.players[propState.ownerId!];

    const rent = calculateRent(space, state.properties, state.lastRoll || undefined);

    get().addLogEntry(`${player.name} pays $${rent} rent to ${owner.name}`, 'money');
    showRentToast(player.name, owner.name, rent, player.color);

    set(state => ({
      players: state.players.map((p, i) => {
        if (i === state.currentPlayer) {
          return { ...p, money: p.money - rent };
        }
        if (i === propState.ownerId) {
          return { ...p, money: p.money + rent };
        }
        return p;
      }),
      phase: 'landed',
      selectedProperty: null,
    }));

    get().checkBankruptcy();
  },

  buildHouse: (propertyId: number) => {
    const state = get();
    const player = state.players[state.currentPlayer];
    const space = boardSpaces[propertyId];

    if (!canBuildOnProperty(propertyId, player.id, state.properties, state.availableHouses)) {
      return;
    }

    if (player.money < (space.houseCost || 0)) {
      get().addLogEntry(`${player.name} cannot afford to build`, 'info');
      return;
    }

    const propState = state.properties[propertyId];
    const isHotel = propState.houses === 4;

    get().addLogEntry(
      `${player.name} built a ${isHotel ? 'hotel' : 'house'} on ${space.name}`,
      'property'
    );
    showBuildToast(player.name, isHotel ? 'hotel' : 'house', space.name, player.color);

    set(state => ({
      players: state.players.map((p, i) =>
        i === state.currentPlayer
          ? { ...p, money: p.money - (space.houseCost || 0) }
          : p
      ),
      properties: {
        ...state.properties,
        [propertyId]: {
          ...state.properties[propertyId],
          houses: state.properties[propertyId].houses + 1,
        },
      },
      availableHouses: isHotel
        ? state.availableHouses + 4
        : state.availableHouses - 1,
      availableHotels: isHotel
        ? state.availableHotels - 1
        : state.availableHotels,
    }));
  },

  sellHouse: (propertyId: number) => {
    const state = get();
    const player = state.players[state.currentPlayer];
    const space = boardSpaces[propertyId];

    if (!canSellHouse(propertyId, player.id, state.properties)) {
      return;
    }

    const propState = state.properties[propertyId];
    const isHotel = propState.houses === 5;
    const sellPrice = Math.floor((space.houseCost || 0) / 2);

    get().addLogEntry(
      `${player.name} sold a ${isHotel ? 'hotel' : 'house'} on ${space.name} for $${sellPrice}`,
      'property'
    );

    set(state => ({
      players: state.players.map((p, i) =>
        i === state.currentPlayer ? { ...p, money: p.money + sellPrice } : p
      ),
      properties: {
        ...state.properties,
        [propertyId]: {
          ...state.properties[propertyId],
          houses: state.properties[propertyId].houses - 1,
        },
      },
      availableHouses: isHotel
        ? state.availableHouses - 4
        : state.availableHouses + 1,
      availableHotels: isHotel
        ? state.availableHotels + 1
        : state.availableHotels,
    }));
  },

  mortgageProperty: (propertyId: number) => {
    const state = get();
    const player = state.players[state.currentPlayer];
    const space = boardSpaces[propertyId];
    const propState = state.properties[propertyId];

    if (propState.ownerId !== player.id || propState.isMortgaged || propState.houses > 0) {
      return;
    }

    const mortgageValue = space.mortgage || 0;

    get().addLogEntry(`${player.name} mortgaged ${space.name} for $${mortgageValue}`, 'property');

    set(state => ({
      players: state.players.map((p, i) =>
        i === state.currentPlayer ? { ...p, money: p.money + mortgageValue } : p
      ),
      properties: {
        ...state.properties,
        [propertyId]: {
          ...state.properties[propertyId],
          isMortgaged: true,
        },
      },
    }));
  },

  unmortgageProperty: (propertyId: number) => {
    const state = get();
    const player = state.players[state.currentPlayer];
    const space = boardSpaces[propertyId];
    const propState = state.properties[propertyId];

    if (propState.ownerId !== player.id || !propState.isMortgaged) {
      return;
    }

    const unmortgageCost = Math.floor((space.mortgage || 0) * 1.1);

    if (player.money < unmortgageCost) {
      get().addLogEntry(`${player.name} cannot afford to unmortgage ${space.name}`, 'info');
      return;
    }

    get().addLogEntry(`${player.name} unmortgaged ${space.name} for $${unmortgageCost}`, 'property');

    set(state => ({
      players: state.players.map((p, i) =>
        i === state.currentPlayer ? { ...p, money: p.money - unmortgageCost } : p
      ),
      properties: {
        ...state.properties,
        [propertyId]: {
          ...state.properties[propertyId],
          isMortgaged: false,
        },
      },
    }));
  },

  initiateTrade: (fromPlayer: number, toPlayer: number) => {
    set({
      phase: 'trading',
      activeModal: 'trade',
      trade: {
        fromPlayer,
        toPlayer,
        offerMoney: 0,
        requestMoney: 0,
        offerProperties: [],
        requestProperties: [],
        offerGetOutOfJailCards: 0,
        requestGetOutOfJailCards: 0,
      },
    });
  },

  updateTrade: (updates) => {
    set(state => ({
      trade: state.trade ? { ...state.trade, ...updates } : null,
    }));
  },

  acceptTrade: () => {
    const state = get();
    if (!state.trade) return;

    const {
      fromPlayer,
      toPlayer,
      offerMoney,
      requestMoney,
      offerProperties,
      requestProperties,
      offerGetOutOfJailCards,
      requestGetOutOfJailCards,
    } = state.trade;

    const from = state.players[fromPlayer];
    const to = state.players[toPlayer];

    get().addLogEntry(`${from.name} traded with ${to.name}`, 'property');

    set(state => ({
      players: state.players.map((p, i) => {
        if (i === fromPlayer) {
          return {
            ...p,
            money: p.money - offerMoney + requestMoney,
            properties: [
              ...p.properties.filter(id => !offerProperties.includes(id)),
              ...requestProperties,
            ],
            getOutOfJailCards: p.getOutOfJailCards - offerGetOutOfJailCards + requestGetOutOfJailCards,
          };
        }
        if (i === toPlayer) {
          return {
            ...p,
            money: p.money + offerMoney - requestMoney,
            properties: [
              ...p.properties.filter(id => !requestProperties.includes(id)),
              ...offerProperties,
            ],
            getOutOfJailCards: p.getOutOfJailCards + offerGetOutOfJailCards - requestGetOutOfJailCards,
          };
        }
        return p;
      }),
      properties: {
        ...state.properties,
        ...offerProperties.reduce((acc, propId) => ({
          ...acc,
          [propId]: { ...state.properties[propId], ownerId: toPlayer },
        }), {}),
        ...requestProperties.reduce((acc, propId) => ({
          ...acc,
          [propId]: { ...state.properties[propId], ownerId: fromPlayer },
        }), {}),
      },
      trade: null,
      activeModal: null,
      phase: 'landed',
    }));
  },

  declineTrade: () => {
    set({
      trade: null,
      activeModal: null,
      phase: 'landed',
    });
  },

  payJailFine: () => {
    const state = get();
    const player = state.players[state.currentPlayer];

    if (player.money < JAIL_FINE) {
      get().addLogEntry(`${player.name} cannot afford the jail fine`, 'info');
      return;
    }

    get().addLogEntry(`${player.name} paid $${JAIL_FINE} to get out of jail`, 'jail');

    set(state => ({
      players: state.players.map((p, i) =>
        i === state.currentPlayer
          ? { ...p, money: p.money - JAIL_FINE, inJail: false, jailTurns: 0 }
          : p
      ),
      phase: 'rolling',
    }));
  },

  useGetOutOfJailCard: () => {
    const state = get();
    const player = state.players[state.currentPlayer];

    if (player.getOutOfJailCards <= 0) return;

    get().addLogEntry(`${player.name} used a Get Out of Jail Free card`, 'jail');

    set(state => ({
      players: state.players.map((p, i) =>
        i === state.currentPlayer
          ? {
              ...p,
              getOutOfJailCards: p.getOutOfJailCards - 1,
              inJail: false,
              jailTurns: 0,
            }
          : p
      ),
      phase: 'rolling',
    }));
  },

  tryRollForJail: () => {
    const state = get();
    const player = state.players[state.currentPlayer];
    const roll = rollDiceUtil();
    const doubles = isDoubles(roll);
    const total = getDiceTotal(roll);

    get().addLogEntry(`${player.name} rolled ${roll[0]} and ${roll[1]} in jail`, 'jail');
    showRollToast(player.name, roll, player.color);

    if (doubles) {
      get().addLogEntry(`${player.name} rolled doubles and is free!`, 'jail');
      showJailToast(player.name, 'rolled doubles and is free!', player.color);
      set(state => ({
        lastRoll: roll,
        players: state.players.map((p, i) =>
          i === state.currentPlayer
            ? { ...p, inJail: false, jailTurns: 0 }
            : p
        ),
        phase: 'moving',
      }));
      const newPosition = getNextPosition(player.position, total);
      get().movePlayerToPosition(state.currentPlayer, newPosition, false);
    } else {
      const newJailTurns = player.jailTurns + 1;
      if (newJailTurns >= MAX_JAIL_TURNS) {
        get().addLogEntry(`${player.name} must pay the fine after ${MAX_JAIL_TURNS} turns`, 'jail');
        set(state => ({
          lastRoll: roll,
          players: state.players.map((p, i) =>
            i === state.currentPlayer
              ? { ...p, money: p.money - JAIL_FINE, inJail: false, jailTurns: 0 }
              : p
          ),
          phase: 'moving',
        }));
        const newPosition = getNextPosition(player.position, total);
        get().movePlayerToPosition(state.currentPlayer, newPosition, false);
        get().checkBankruptcy();
      } else {
        set(state => ({
          lastRoll: roll,
          players: state.players.map((p, i) =>
            i === state.currentPlayer
              ? { ...p, jailTurns: newJailTurns }
              : p
          ),
          phase: 'landed',
        }));
      }
    }
  },

  drawCard: (type: 'chance' | 'community_chest') => {
    const state = get();
    const deck = type === 'chance' ? state.chanceCards : state.communityChestCards;
    const card = deck[0];
    const remainingDeck = deck.slice(1);

    if (card.action.type === 'get_out_of_jail') {
      remainingDeck.push(card);
    } else {
      remainingDeck.push(card);
    }

    const player = state.players[state.currentPlayer];
    get().addLogEntry(`${player.name} drew: "${card.text}"`, 'card');
    showCardToast(player.name, type, card.text, player.color);

    set({
      drawnCard: card,
      [type === 'chance' ? 'chanceCards' : 'communityChestCards']: remainingDeck,
      phase: 'card_action',
      activeModal: 'card',
    });
  },

  executeCardAction: () => {
    const state = get();
    const card = state.drawnCard;
    if (!card) return;

    const player = state.players[state.currentPlayer];
    const action = card.action;

    set({ drawnCard: null, activeModal: null });

    switch (action.type) {
      case 'collect':
        set(state => ({
          players: state.players.map((p, i) =>
            i === state.currentPlayer ? { ...p, money: p.money + action.amount } : p
          ),
          phase: 'landed',
        }));
        break;

      case 'pay':
        set(state => ({
          players: state.players.map((p, i) =>
            i === state.currentPlayer ? { ...p, money: p.money - action.amount } : p
          ),
          phase: 'landed',
        }));
        get().checkBankruptcy();
        break;

      case 'advance_to_go':
        get().movePlayerToPosition(state.currentPlayer, 0, true);
        break;

      case 'move':
        const collectGo = action.position < player.position;
        get().movePlayerToPosition(state.currentPlayer, action.position, collectGo);
        break;

      case 'move_back':
        const newPos = (player.position - action.spaces + 40) % 40;
        get().movePlayerToPosition(state.currentPlayer, newPos, false);
        break;

      case 'move_nearest':
        let targetPos: number;
        if (action.spaceType === 'railroad') {
          targetPos = getNearestRailroad(player.position);
        } else {
          targetPos = getNearestUtility(player.position);
        }
        const passGo = targetPos < player.position;
        get().movePlayerToPosition(state.currentPlayer, targetPos, passGo);
        break;

      case 'jail':
        set(state => ({
          players: state.players.map((p, i) =>
            i === state.currentPlayer
              ? { ...p, position: JAIL_POSITION, inJail: true, jailTurns: 0 }
              : p
          ),
          doublesCount: 0,
          phase: 'landed',
        }));
        break;

      case 'get_out_of_jail':
        set(state => ({
          players: state.players.map((p, i) =>
            i === state.currentPlayer
              ? { ...p, getOutOfJailCards: p.getOutOfJailCards + 1 }
              : p
          ),
          phase: 'landed',
        }));
        break;

      case 'repairs':
        const cost = getRepairCost(
          state.currentPlayer,
          state.properties,
          action.houseAmount,
          action.hotelAmount
        );
        set(state => ({
          players: state.players.map((p, i) =>
            i === state.currentPlayer ? { ...p, money: p.money - cost } : p
          ),
          phase: 'landed',
        }));
        get().checkBankruptcy();
        break;

      case 'pay_each_player':
        const totalPay = action.amount * (state.players.filter(p => !p.isBankrupt).length - 1);
        set(state => ({
          players: state.players.map((p, i) => {
            if (p.isBankrupt) return p;
            if (i === state.currentPlayer) {
              return { ...p, money: p.money - totalPay };
            }
            return { ...p, money: p.money + action.amount };
          }),
          phase: 'landed',
        }));
        get().checkBankruptcy();
        break;

      case 'collect_from_each':
        const totalCollect = action.amount * (state.players.filter(p => !p.isBankrupt).length - 1);
        set(state => ({
          players: state.players.map((p, i) => {
            if (p.isBankrupt) return p;
            if (i === state.currentPlayer) {
              return { ...p, money: p.money + totalCollect };
            }
            return { ...p, money: p.money - action.amount };
          }),
          phase: 'landed',
        }));
        break;
    }
  },

  checkBankruptcy: () => {
    const state = get();
    const player = state.players[state.currentPlayer];

    if (player.money < 0) {
      set({ phase: 'bankrupt', activeModal: 'bankruptcy' });
    }
  },

  declareBankruptcy: (toPlayerId?: number) => {
    const state = get();
    const player = state.players[state.currentPlayer];

    get().addLogEntry(`${player.name} declared bankruptcy!`, 'system');
    showBankruptToast(player.name, player.color);

    if (toPlayerId !== undefined) {
      set(state => ({
        players: state.players.map((p, i) => {
          if (i === state.currentPlayer) {
            return { ...p, isBankrupt: true, money: 0, properties: [] };
          }
          if (i === toPlayerId) {
            return {
              ...p,
              money: p.money + Math.max(0, player.money),
              properties: [...p.properties, ...player.properties],
              getOutOfJailCards: p.getOutOfJailCards + player.getOutOfJailCards,
            };
          }
          return p;
        }),
        properties: {
          ...state.properties,
          ...player.properties.reduce((acc, propId) => ({
            ...acc,
            [propId]: { ...state.properties[propId], ownerId: toPlayerId },
          }), {}),
        },
      }));
    } else {
      set(state => ({
        players: state.players.map((p, i) =>
          i === state.currentPlayer
            ? { ...p, isBankrupt: true, money: 0, properties: [] }
            : p
        ),
        properties: {
          ...state.properties,
          ...player.properties.reduce((acc, propId) => ({
            ...acc,
            [propId]: { ...state.properties[propId], ownerId: null, houses: 0, isMortgaged: false },
          }), {}),
        },
      }));
    }

    set({ activeModal: null });

    const activePlayers = get().players.filter(p => !p.isBankrupt);
    if (activePlayers.length === 1) {
      get().addLogEntry(`${activePlayers[0].name} wins the game!`, 'system');
      showWinToast(activePlayers[0].name, activePlayers[0].color);
      set({
        phase: 'game_over',
        winner: activePlayers[0].id,
        activeModal: 'win',
      });
    } else {
      get().endTurn();
    }
  },

  endTurn: () => {
    const state = get();
    const doubles = state.lastRoll && isDoubles(state.lastRoll);

    if (doubles && state.doublesCount > 0 && !state.players[state.currentPlayer].inJail) {
      set({ phase: 'rolling' });
      return;
    }

    let nextPlayer = (state.currentPlayer + 1) % state.players.length;
    while (state.players[nextPlayer].isBankrupt) {
      nextPlayer = (nextPlayer + 1) % state.players.length;
    }

    const nextPlayerObj = state.players[nextPlayer];
    get().addLogEntry(`${nextPlayerObj.name}'s turn`, 'system');
    showTurnToast(nextPlayerObj.name, nextPlayerObj.color);

    set({
      currentPlayer: nextPlayer,
      doublesCount: 0,
      lastRoll: null,
      selectedProperty: null,
      phase: nextPlayerObj.inJail ? 'jail_decision' : 'rolling',
      activeModal: nextPlayerObj.inJail ? 'jail' : null,
    });
  },

  setActiveModal: (modal: ModalType) => {
    set({ activeModal: modal });
  },

  setSelectedProperty: (propertyId: number | null) => {
    set({ selectedProperty: propertyId, activeModal: propertyId !== null ? 'property' : null });
  },

  resetGame: () => {
    set(initialState);
  },
}));

type HandleLanding = (position: number) => void;
type CheckBankruptcy = () => void;

declare module './types' {
  interface GameActions {
    handleLanding: HandleLanding;
    checkBankruptcy: CheckBankruptcy;
  }
}
