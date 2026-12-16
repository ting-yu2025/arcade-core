# Changelog

## 1.5.0

- Add spectator views with no private dice.
- Share typed chat messages between the frontend and realtime service.

## 1.4.0

- Include the challenged bid in Liar's Dice results so clients can explain the count.

## 1.3.0

- Added pure Liar's Dice functions and shared WebSocket message types.
- Kept all previous 2048 and Battleship exports, so both apps can upgrade together.

## 1.2.0

- Added pure Battleship board creation, shooting, sunk ship, and game completion helpers.

## 1.1.0

- Added `scoreGained(board, direction)` to calculate points earned from merges.

## 1.0.0

- Added the 2048 `move`, `canMove`, `hasMoves`, and `spawn` functions.
- Added TypeScript type declarations.
