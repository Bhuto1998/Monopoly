export type GamePhase =
  | 'setup'
  | 'rolling'
  | 'moving'
  | 'landed'
  | 'buying'
  | 'auction'
  | 'paying_rent'
  | 'card_action'
  | 'jail_decision'
  | 'building'
  | 'trading'
  | 'bankrupt'
  | 'game_over';

export type SpaceType =
  | 'property'
  | 'railroad'
  | 'utility'
  | 'tax'
  | 'chance'
  | 'community_chest'
  | 'go'
  | 'jail'
  | 'free_parking'
  | 'go_to_jail';

export type ColorGroup =
  | 'brown'
  | 'lightblue'
  | 'pink'
  | 'orange'
  | 'red'
  | 'yellow'
  | 'green'
  | 'blue';

export type ModalType =
  | 'property'
  | 'auction'
  | 'trade'
  | 'card'
  | 'jail'
  | 'bankruptcy'
  | 'win'
  | 'build'
  | null;

export interface BoardSpace {
  id: number;
  name: string;
  type: SpaceType;
  price?: number;
  colorGroup?: ColorGroup;
  rent?: number[];
  houseCost?: number;
  mortgage?: number;
  taxAmount?: number;
}

export interface Player {
  id: number;
  name: string;
  money: number;
  position: number;
  properties: number[];
  inJail: boolean;
  jailTurns: number;
  getOutOfJailCards: number;
  isBankrupt: boolean;
  color: string;
}

export interface PropertyState {
  ownerId: number | null;
  houses: number;
  isMortgaged: boolean;
}

export interface Card {
  id: number;
  type: 'chance' | 'community_chest';
  text: string;
  action: CardAction;
}

export type CardAction =
  | { type: 'collect'; amount: number }
  | { type: 'pay'; amount: number }
  | { type: 'move'; position: number }
  | { type: 'move_nearest'; spaceType: 'railroad' | 'utility' }
  | { type: 'move_back'; spaces: number }
  | { type: 'jail' }
  | { type: 'get_out_of_jail' }
  | { type: 'repairs'; houseAmount: number; hotelAmount: number }
  | { type: 'pay_each_player'; amount: number }
  | { type: 'collect_from_each'; amount: number }
  | { type: 'advance_to_go' };

export interface AuctionState {
  propertyId: number;
  currentBid: number;
  currentBidder: number | null;
  participants: number[];
  passedPlayers: number[];
}

export interface TradeOffer {
  fromPlayer: number;
  toPlayer: number;
  offerMoney: number;
  requestMoney: number;
  offerProperties: number[];
  requestProperties: number[];
  offerGetOutOfJailCards: number;
  requestGetOutOfJailCards: number;
}

export interface LogEntry {
  id: number;
  timestamp: number;
  message: string;
  type: 'info' | 'money' | 'property' | 'card' | 'jail' | 'system';
}

export interface GameState {
  phase: GamePhase;
  currentPlayer: number;
  doublesCount: number;
  lastRoll: [number, number] | null;
  players: Player[];
  properties: Record<number, PropertyState>;
  availableHouses: number;
  availableHotels: number;
  chanceCards: Card[];
  communityChestCards: Card[];
  drawnCard: Card | null;
  selectedProperty: number | null;
  activeModal: ModalType;
  auction: AuctionState | null;
  trade: TradeOffer | null;
  gameLog: LogEntry[];
  winner: number | null;
}

export interface GameActions {
  initializeGame: (playerNames: string[]) => void;
  rollDice: () => void;
  movePlayer: (playerId: number, spaces: number) => void;
  movePlayerToPosition: (playerId: number, position: number, collectGo?: boolean) => void;
  buyProperty: () => void;
  declineProperty: () => void;
  startAuction: () => void;
  placeBid: (playerId: number, amount: number) => void;
  passBid: (playerId: number) => void;
  endAuction: () => void;
  payRent: () => void;
  buildHouse: (propertyId: number) => void;
  sellHouse: (propertyId: number) => void;
  mortgageProperty: (propertyId: number) => void;
  unmortgageProperty: (propertyId: number) => void;
  initiateTrade: (fromPlayer: number, toPlayer: number) => void;
  updateTrade: (trade: Partial<TradeOffer>) => void;
  acceptTrade: () => void;
  declineTrade: () => void;
  payJailFine: () => void;
  useGetOutOfJailCard: () => void;
  tryRollForJail: () => void;
  declareBankruptcy: (toPlayerId?: number) => void;
  endTurn: () => void;
  setActiveModal: (modal: ModalType) => void;
  setSelectedProperty: (propertyId: number | null) => void;
  addLogEntry: (message: string, type: LogEntry['type']) => void;
  drawCard: (type: 'chance' | 'community_chest') => void;
  executeCardAction: () => void;
  resetGame: () => void;
}
