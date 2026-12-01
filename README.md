# arcade-core

Pure functions for 2048 and Battleship game logic. The package has no Svelte, Hono, or database dependency.

## Functions

- `move(board, direction)`: Returns the board after moving in the given direction.
- `canMove(board, direction)`: Returns true if moving in that direction changes the board.
- `hasMoves(board)`: Returns true if the board can move in at least one direction.
- `spawn(board, rng)`: Returns a new board with a 2 or 4 added to a random empty cell.
- `scoreGained(board, direction)`: Returns the points earned by merges in that move.

## Install

```bash
npm install @ting-yu/arcade-core
```

## Example

```ts
import { move } from '@ting-yu/arcade-core';

const board = [
  [2, 0, 2, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0]
];

const nextBoard = move(board, 'left');
console.log(nextBoard[0]); // [4, 0, 0, 0]
```

## Battleship

`createRandomBoard(random = Math.random)` places a carrier (5), battleship (4), cruiser (3), submarine (3), and destroyer (2) on a 10×10 board. Pass a repeatable random function for tests.

Coordinates use `x` for the column and `y` for the row, both starting at zero.

- `isValidShot(board, x, y)` checks bounds and whether the square is untried.
- `updateBoard(board, x, y)` returns a **new** board with a hit or miss recorded; it throws for an invalid or repeated shot.
- `isGameComplete(board)` is true once every ship cell has been hit.
- `getSunkShips(board)` lists ships whose every cell has been hit.

The board contains the full hidden ship layout. A backend must filter it before sending an opponent's board to a player.

