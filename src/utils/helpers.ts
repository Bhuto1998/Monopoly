export const formatMoney = (amount: number): string => {
  return `$${amount.toLocaleString()}`;
};

export const rollDie = (): number => {
  return Math.floor(Math.random() * 6) + 1;
};

export const rollDice = (): [number, number] => {
  return [rollDie(), rollDie()];
};

export const isDoubles = (roll: [number, number]): boolean => {
  return roll[0] === roll[1];
};

export const getDiceTotal = (roll: [number, number]): number => {
  return roll[0] + roll[1];
};

export const getNextPosition = (current: number, spaces: number): number => {
  return (current + spaces) % 40;
};

export const passedGo = (oldPosition: number, newPosition: number): boolean => {
  return newPosition < oldPosition && newPosition !== 10;
};

export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

export const getShortPropertyName = (name: string): string => {
  return name
    .replace(' Avenue', ' Ave')
    .replace(' Place', ' Pl')
    .replace(' Railroad', ' RR')
    .replace(' Gardens', ' Gdns');
};

export const generateId = (): number => {
  return Date.now() + Math.random();
};
