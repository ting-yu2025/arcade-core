export type Bid = { quantity: number; face: number };

export function rollDice(count: number, random: () => number = Math.random): number[] {
  if (!Number.isInteger(count) || count < 0 || count > 5) {
    throw new RangeError('Dice count must be from 0 to 5');
  }
  return Array.from({ length: count }, () => {
    const value = random();
    if (!Number.isFinite(value) || value < 0 || value >= 1) {
      throw new RangeError('Random function must return a value from 0 to below 1');
    }
    return Math.floor(value * 6) + 1;
  });
}

export function isHigherBid(bid: Bid, previousBid: Bid | null): boolean {
  if (!Number.isInteger(bid.quantity) || bid.quantity < 1 ||
      !Number.isInteger(bid.face) || bid.face < 1 || bid.face > 6) return false;
  return previousBid === null || bid.quantity > previousBid.quantity ||
    (bid.quantity === previousBid.quantity && bid.face > previousBid.face);
}

// Ones count as every face except when the bid itself is for ones.
export function countMatching(allDice: number[][], face: number): number {
  if (!Number.isInteger(face) || face < 1 || face > 6) throw new RangeError('Face must be 1 to 6');
  return allDice.flat().filter((die) => die === face || (face !== 1 && die === 1)).length;
}

export function resolveChallenge(bid: Bid, allDice: number[][]): {
  matching: number; bidWasTrue: boolean; loser: 'bidder' | 'challenger';
} {
  if (!isHigherBid(bid, null)) throw new Error('Invalid bid');
  const matching = countMatching(allDice, bid.face);
  const bidWasTrue = matching >= bid.quantity;
  return { matching, bidWasTrue, loser: bidWasTrue ? 'challenger' : 'bidder' };
}
