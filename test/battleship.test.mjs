import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BATTLESHIP_SIZE, FLEET, createRandomBoard, isValidShot,
  updateBoard, isGameComplete, getSunkShips
} from '../dist/index.js';

test('random board places the whole fleet without overlap and is reproducible', () => {
  const board = createRandomBoard(() => 0);
  assert.equal(board.length, BATTLESHIP_SIZE);
  assert.ok(board.every((row) => row.length === BATTLESHIP_SIZE));
  for (const [ship, length] of Object.entries(FLEET)) {
    assert.equal(board.flat().filter((cell) => cell.ship === ship).length, length);
  }
  assert.deepEqual(board, createRandomBoard(() => 0));
});

test('a shot records hit or miss on a new board and cannot be repeated', () => {
  const board = createRandomBoard(() => 0);
  const hit = board.flatMap((row, y) => row.map((cell, x) => ({ cell, x, y })))
    .find(({ cell }) => cell.ship !== null);
  const afterHit = updateBoard(board, hit.x, hit.y);
  assert.equal(board[hit.y][hit.x].shot, null);
  assert.equal(afterHit[hit.y][hit.x].shot, 'hit');
  assert.equal(isValidShot(afterHit, hit.x, hit.y), false);
  assert.throws(() => updateBoard(afterHit, hit.x, hit.y), RangeError);

  const miss = board.flatMap((row, y) => row.map((cell, x) => ({ cell, x, y })))
    .find(({ cell }) => cell.ship === null);
  assert.equal(updateBoard(board, miss.x, miss.y)[miss.y][miss.x].shot, 'miss');
  assert.equal(isValidShot(board, -1, 0), false);
});

test('sunk ships and game completion depend on every ship cell being hit', () => {
  let board = createRandomBoard(() => 0);
  assert.equal(isGameComplete(board), false);
  for (let y = 0; y < BATTLESHIP_SIZE; y++) {
    for (let x = 0; x < BATTLESHIP_SIZE; x++) {
      if (board[y][x].ship !== null) board = updateBoard(board, x, y);
    }
  }
  assert.equal(isGameComplete(board), true);
  assert.deepEqual(getSunkShips(board).sort(), Object.keys(FLEET).sort());
});
