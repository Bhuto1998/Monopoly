import { ColorGroup } from '../store/types';

export const STARTING_MONEY = 1500;
export const GO_SALARY = 200;
export const JAIL_FINE = 50;
export const MAX_JAIL_TURNS = 3;
export const TOTAL_HOUSES = 32;
export const TOTAL_HOTELS = 12;
export const JAIL_POSITION = 10;
export const GO_TO_JAIL_POSITION = 30;

export const COLOR_GROUP_SIZES: Record<ColorGroup, number> = {
  brown: 2,
  lightblue: 3,
  pink: 3,
  orange: 3,
  red: 3,
  yellow: 3,
  green: 3,
  blue: 2,
};

export const COLOR_GROUP_CSS: Record<ColorGroup, string> = {
  brown: 'var(--property-brown)',
  lightblue: 'var(--property-lightblue)',
  pink: 'var(--property-pink)',
  orange: 'var(--property-orange)',
  red: 'var(--property-red)',
  yellow: 'var(--property-yellow)',
  green: 'var(--property-green)',
  blue: 'var(--property-blue)',
};

export const PLAYER_COLORS = [
  'var(--player-1)',
  'var(--player-2)',
  'var(--player-3)',
  'var(--player-4)',
  'var(--player-5)',
  'var(--player-6)',
];

export const PLAYER_TOKENS = ['🚗', '🎩', '🐕', '🚢', '👟', '💎'];

export const RAILROAD_POSITIONS = [5, 15, 25, 35];
export const UTILITY_POSITIONS = [12, 28];

export const RAILROAD_RENTS = [25, 50, 100, 200];
export const UTILITY_MULTIPLIERS = [4, 10];
