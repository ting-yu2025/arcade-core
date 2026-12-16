export * from './battleship.js';
export * from './liars-dice.js';
export * from './dice-protocol.js';
export * from './chat-protocol.js';

export type Board = number [][];
export type Direction = 'left' | 'right' | 'up' | 'down';

function removeZeros(row: number[]): number[] {    
    return row.filter((value => value!==0));
}


type MergeResult = { row: number[]; points: number };

function mergeLeftWithPoints(row: number[]): MergeResult {
    const values = removeZeros(row);
    const result: number[] = [];
    let points = 0;

    for (let index = 0; index < values.length; index++) {
        if (values[index] === values[index + 1]) {
            const mergedValue = values[index] * 2;
            result.push(mergedValue);
            points += mergedValue;
            index++;
        } else {
            result.push(values[index]);
        }
    }

    while (result.length < row.length) {
        result.push(0);
    }

    return { row: result, points };
}

function mergeLeft(row: number[]): number[] {
    return mergeLeftWithPoints(row).row;
}


function moveBoardLeft(board: Board): Board {
    return board.map((row) => mergeLeft(row));
}

function reverseRow(row: number[]): number[] {
    return [...row].reverse();
  }


function mergeRight(row: number[]): number[] {
    const reversed = reverseRow(row);
    const merged = mergeLeft(reversed);
    return reverseRow(merged);
}

function moveBoardRight(board: Board): Board {
    return board.map((row) => mergeRight(row));
  }


function getColumn(board: Board, column: number): number[] {
    return board.map((row) => row[column]);
}


function transpose(board: Board): Board {
    const result: Board = [];

    for (let column = 0; column<board.length; column++) {
        result.push(getColumn(board, column));
    }
    return result;
}


function moveBoardUp(board: Board):Board {
    const ColumnsAsRow = transpose(board);
    const moveLeft = moveBoardLeft(ColumnsAsRow);
    return transpose(moveLeft);
}


function moveBoardDown(board: Board):Board {
    const ColumnsAsRow = transpose(board);
    const moveRight = moveBoardRight(ColumnsAsRow);
    return transpose(moveRight);
}


export function move (board: Board, direction: Direction): Board {
    if (direction === 'left') return moveBoardLeft(board);
    if (direction === 'right') return moveBoardRight(board);
    if (direction === 'up') return moveBoardUp(board);
    return moveBoardDown(board);
}



export function canMove(board: Board, direction: Direction): boolean {
    const nextBoard = move(board, direction);

    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            if (board[row][col] !== nextBoard[row][col]) {
                return true;
            }
        }
    }

    return false;
}


export function hasMoves(board: Board): boolean {
    return canMove(board, 'left')
        || canMove(board,'right')
        || canMove(board, 'up')
        || canMove(board, 'down');
}


type Position = { row: number; col: number };

function getEmptyCells(board: Board): Position[] {
    const emptyCells: Position[] = [];

    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            if (board[row][col] === 0) {
                emptyCells.push({ row, col });
            }
        }
    }

    return emptyCells;
}


export function spawn(board: Board, rng:() => number = Math.random):Board {
    const emptyCells = getEmptyCells(board);
    const nextBoard = board.map((row) => [...row]);

    if (emptyCells.length === 0) return nextBoard;

    const randomIndex = Math.floor(rng()* emptyCells.length);
    const position = emptyCells[randomIndex];
    const value = rng() < 0.9? 2:4;

    nextBoard[position.row][position.col] = value;
    return nextBoard;
}


export function scoreGained(board: Board, direction: Direction): number {
    let rows = board;

    if (direction === 'up' || direction === 'down') {
        rows = transpose(board);
    }

    let total = 0;

    for (const row of rows) {
        total += mergeLeftWithPoints(row).points;
    }

    return total;
}
