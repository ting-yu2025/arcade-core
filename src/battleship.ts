export const BATTLESHIP_SIZE = 10;

export const FLEET = {
  carrier: 5,
  battleship: 4,
  cruiser: 3,
  submarine: 3,
  destroyer: 2
} as const;

export type ShipName = keyof typeof FLEET;
export type ShotResult = 'hit' | 'miss' | null;
export type BattleCell = { ship: ShipName | null; shot: ShotResult };
export type BattleshipBoard = BattleCell[][];

export function createEmptyBoard(): BattleshipBoard {
  return Array.from({ length: BATTLESHIP_SIZE }, () =>
    Array.from({ length: BATTLESHIP_SIZE }, () => ({ ship: null, shot: null }))
  );
}

export function isValidShot(board: BattleshipBoard, x: number, y: number): boolean {
  return Number.isInteger(x) && Number.isInteger(y)
    && x >= 0 && x < BATTLESHIP_SIZE
    && y >= 0 && y < BATTLESHIP_SIZE
    && board[y]?.[x]?.shot === null;
}

export function updateBoard(board: BattleshipBoard, x: number, y: number): BattleshipBoard {
  if (!isValidShot(board, x, y)) {
    throw new RangeError('Shot must target an untried square on the board');
  }

  return board.map((row, rowIndex) => row.map((cell, columnIndex) => {
    if (rowIndex === y && columnIndex === x) {
      return { ...cell, shot: cell.ship === null ? 'miss' : 'hit' };
    }
    return { ...cell };
  }));
}

export function isGameComplete(board: BattleshipBoard): boolean {
  const ships = board.flat().filter((cell) => cell.ship !== null);
  return ships.length > 0 && ships.every((cell) => cell.shot === 'hit');
}

export function getSunkShips(board: BattleshipBoard): ShipName[] {
  return (Object.keys(FLEET) as ShipName[]).filter((name) => {
    const cells = board.flat().filter((cell) => cell.ship === name);
    return cells.length === FLEET[name] && cells.every((cell) => cell.shot === 'hit');
  });
}

type Placement = { x: number; y: number; horizontal: boolean };

function fits(board: BattleshipBoard, name: ShipName, placement: Placement): boolean {
  return Array.from({ length: FLEET[name] }, (_, offset) => {
    const x = placement.x + (placement.horizontal ? offset : 0);
    const y = placement.y + (placement.horizontal ? 0 : offset);
    return board[y]?.[x]?.ship === null;
  }).every(Boolean);
}

export function createRandomBoard(random: () => number = Math.random): BattleshipBoard {
  const board = createEmptyBoard();

  for (const name of Object.keys(FLEET) as ShipName[]) {
    const placements: Placement[] = [];
    for (let y = 0; y < BATTLESHIP_SIZE; y++) {
      for (let x = 0; x < BATTLESHIP_SIZE; x++) {
        for (const horizontal of [true, false]) {
          const placement = { x, y, horizontal };
          if (fits(board, name, placement)) placements.push(placement);
        }
      }
    }

    if (placements.length === 0) throw new Error(`No space for ${name}`);
    const value = random();
    if (!Number.isFinite(value) || value < 0 || value >= 1) {
      throw new RangeError('Random function must return a value from 0 to below 1');
    }
    const placement = placements[Math.floor(value * placements.length)];
    for (let offset = 0; offset < FLEET[name]; offset++) {
      const x = placement.x + (placement.horizontal ? offset : 0);
      const y = placement.y + (placement.horizontal ? 0 : offset);
      board[y][x].ship = name;
    }
  }

  return board;
}
