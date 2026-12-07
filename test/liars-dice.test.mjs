import test from 'node:test';
import assert from 'node:assert/strict';
import { rollDice, isHigherBid, countMatching, resolveChallenge } from '../dist/index.js';

test('rolls predictable dice with an injected random function', () => {
  assert.deepEqual(rollDice(3, () => 0), [1, 1, 1]);
  assert.deepEqual(rollDice(2, () => 0.999), [6, 6]);
});

test('a bid raises quantity or raises face at the same quantity', () => {
  assert.equal(isHigherBid({ quantity: 2, face: 4 }, { quantity: 2, face: 3 }), true);
  assert.equal(isHigherBid({ quantity: 3, face: 1 }, { quantity: 2, face: 6 }), true);
  assert.equal(isHigherBid({ quantity: 2, face: 2 }, { quantity: 2, face: 3 }), false);
});

test('ones are wild for other faces and a challenge identifies the loser', () => {
  const dice = [[1, 2], [1, 3], [3, 6]];
  assert.equal(countMatching(dice, 3), 4);
  assert.equal(countMatching(dice, 1), 2);
  assert.deepEqual(resolveChallenge({ quantity: 5, face: 3 }, dice),
    { matching: 4, bidWasTrue: false, loser: 'bidder' });
  assert.equal(resolveChallenge({ quantity: 4, face: 3 }, dice).loser, 'challenger');
});
