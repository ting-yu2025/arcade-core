import type { Bid } from './liars-dice.js';

export type DicePlayerView = { id: string; name: string; connected: boolean; diceCount: number };
export type DiceView = {
  roomId: string;
  yourId: string | null;
  status: 'waiting' | 'playing' | 'finished';
  players: DicePlayerView[];
  yourDice: number[];
  turnPlayerId: string | null;
  lastBid: { playerId: string; bid: Bid } | null;
  lastChallenge: { challengerId: string; loserId: string; bid: Bid; matching: number;
    dice: Record<string, number[]> } | null;
  winnerId: string | null;
};

export type DiceClientMessage =
  | { type: 'authenticate'; payload: { ticket: string } }
  | { type: 'bid'; payload: Bid }
  | { type: 'challenge'; payload: Record<string, never> };

export type DiceServerMessage =
  | { type: 'state'; payload: DiceView }
  | { type: 'error'; payload: { message: string } };
