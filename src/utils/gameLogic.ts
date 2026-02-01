import { BoardSpace, ColorGroup, Player, PropertyState } from '../store/types';
import { boardSpaces, getSpacesByColorGroup } from '../data/boardSpaces';
import { RAILROAD_POSITIONS, UTILITY_POSITIONS, RAILROAD_RENTS, UTILITY_MULTIPLIERS } from '../data/constants';

export const hasMonopoly = (
  playerId: number,
  colorGroup: ColorGroup,
  properties: Record<number, PropertyState>
): boolean => {
  const groupSpaces = getSpacesByColorGroup(colorGroup);
  return groupSpaces.every(
    space => properties[space.id]?.ownerId === playerId
  );
};

export const canBuildOnProperty = (
  propertyId: number,
  playerId: number,
  properties: Record<number, PropertyState>,
  availableHouses: number
): boolean => {
  const space = boardSpaces[propertyId];
  if (!space || space.type !== 'property' || !space.colorGroup) return false;

  const propState = properties[propertyId];
  if (!propState || propState.ownerId !== playerId || propState.isMortgaged) return false;

  if (!hasMonopoly(playerId, space.colorGroup, properties)) return false;

  const currentHouses = propState.houses;
  if (currentHouses >= 5) return false;

  if (currentHouses === 4 && availableHouses < 1) return false;
  if (currentHouses < 4 && availableHouses < 1) return false;

  const groupSpaces = getSpacesByColorGroup(space.colorGroup);
  const minHousesInGroup = Math.min(
    ...groupSpaces.map(s => properties[s.id]?.houses || 0)
  );

  return currentHouses <= minHousesInGroup;
};

export const canSellHouse = (
  propertyId: number,
  playerId: number,
  properties: Record<number, PropertyState>
): boolean => {
  const space = boardSpaces[propertyId];
  if (!space || space.type !== 'property' || !space.colorGroup) return false;

  const propState = properties[propertyId];
  if (!propState || propState.ownerId !== playerId) return false;

  const currentHouses = propState.houses;
  if (currentHouses <= 0) return false;

  const groupSpaces = getSpacesByColorGroup(space.colorGroup);
  const maxHousesInGroup = Math.max(
    ...groupSpaces.map(s => properties[s.id]?.houses || 0)
  );

  return currentHouses >= maxHousesInGroup;
};

export const calculateRent = (
  space: BoardSpace,
  properties: Record<number, PropertyState>,
  diceRoll?: [number, number],
  isFromCard?: boolean
): number => {
  const propState = properties[space.id];
  if (!propState || propState.ownerId === null || propState.isMortgaged) {
    return 0;
  }

  const ownerId = propState.ownerId;

  if (space.type === 'property' && space.rent) {
    const houses = propState.houses;
    let rent = space.rent[houses];

    if (houses === 0 && space.colorGroup && hasMonopoly(ownerId, space.colorGroup, properties)) {
      rent *= 2;
    }

    return rent;
  }

  if (space.type === 'railroad') {
    const ownedRailroads = RAILROAD_POSITIONS.filter(
      pos => properties[pos]?.ownerId === ownerId && !properties[pos]?.isMortgaged
    ).length;
    const rent = RAILROAD_RENTS[ownedRailroads - 1];
    return isFromCard ? rent * 2 : rent;
  }

  if (space.type === 'utility' && diceRoll) {
    const ownedUtilities = UTILITY_POSITIONS.filter(
      pos => properties[pos]?.ownerId === ownerId && !properties[pos]?.isMortgaged
    ).length;
    const multiplier = isFromCard ? 10 : UTILITY_MULTIPLIERS[ownedUtilities - 1];
    return (diceRoll[0] + diceRoll[1]) * multiplier;
  }

  return 0;
};

export const getPlayerNetWorth = (
  player: Player,
  properties: Record<number, PropertyState>
): number => {
  let worth = player.money;

  for (const propId of player.properties) {
    const space = boardSpaces[propId];
    const propState = properties[propId];

    if (space && propState) {
      if (propState.isMortgaged) {
        worth += space.mortgage || 0;
      } else {
        worth += space.price || 0;
      }

      if (space.houseCost && propState.houses > 0) {
        const housesWorth = propState.houses === 5
          ? 4 * space.houseCost + space.houseCost
          : propState.houses * space.houseCost;
        worth += housesWorth / 2;
      }
    }
  }

  worth += player.getOutOfJailCards * 50;

  return worth;
};

export const canAffordRent = (
  player: Player,
  rent: number,
  properties: Record<number, PropertyState>
): boolean => {
  return getPlayerNetWorth(player, properties) >= rent;
};

export const getNearestRailroad = (position: number): number => {
  for (const rr of RAILROAD_POSITIONS) {
    if (rr > position) return rr;
  }
  return RAILROAD_POSITIONS[0];
};

export const getNearestUtility = (position: number): number => {
  for (const util of UTILITY_POSITIONS) {
    if (util > position) return util;
  }
  return UTILITY_POSITIONS[0];
};

export const getPropertiesByColorGroup = (
  playerId: number,
  properties: Record<number, PropertyState>
): Record<ColorGroup, number[]> => {
  const result: Record<ColorGroup, number[]> = {
    brown: [],
    lightblue: [],
    pink: [],
    orange: [],
    red: [],
    yellow: [],
    green: [],
    blue: [],
  };

  for (const [id, state] of Object.entries(properties)) {
    if (state.ownerId === playerId) {
      const space = boardSpaces[parseInt(id)];
      if (space.colorGroup) {
        result[space.colorGroup].push(parseInt(id));
      }
    }
  }

  return result;
};

export const countHousesAndHotels = (
  playerId: number,
  properties: Record<number, PropertyState>
): { houses: number; hotels: number } => {
  let houses = 0;
  let hotels = 0;

  for (const [id, state] of Object.entries(properties)) {
    if (state.ownerId === playerId) {
      const space = boardSpaces[parseInt(id)];
      if (space.type === 'property') {
        if (state.houses === 5) {
          hotels++;
        } else {
          houses += state.houses;
        }
      }
    }
  }

  return { houses, hotels };
};

export const getRepairCost = (
  playerId: number,
  properties: Record<number, PropertyState>,
  houseAmount: number,
  hotelAmount: number
): number => {
  const { houses, hotels } = countHousesAndHotels(playerId, properties);
  return houses * houseAmount + hotels * hotelAmount;
};
