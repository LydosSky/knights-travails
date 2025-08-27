/**
 * A knight's movement on chessboard is defined by L-shape.
 * At max it has 8 possible moves.
 * */
const moves = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
];

/**
 * Shows a knight's shortest possible way between start and end
 * on a chessboard.
 * It also prints steps
 * a position is:
 * - [x, y] where
 *   x is [0, 7]
 *   y is [0, 7]
 *
 * @param {[number, number]} start
 * @param {[number, number]} end
 * @return {void}
 * */
function knightMoves(start, end) {
  const parent = {};
  parent[start] = null;
  const queue = [start];
  while (queue.length > 0) {
    const [currentNode] = queue.splice(0, 1);
    if (checkPosition(currentNode, end)) break;
    for (let move of possibleMoves(currentNode)) {
      if (parent[move] === undefined) {
        parent[move] = currentNode;
        queue.push(move);
      }
    }
  }

  printPath(parent, start, end);
}

/**
 * Print the path taken between start and end
 *
 * @param {Object} parent - object that holds history
 * @param {[number,number]} start
 * @param {[number, number]} end
 * @returns {void}
 * */
function printPath(parent, start, end) {
  const path = [];
  let current = end;

  while (current) {
    path.push(current);
    current = parent[current];
  }

  console.log(`You made it in ${path.length} moves! Here's your path:`);
  for (let move of path.reverse()) console.log(move);
}

/**
 * Retuns an array of possible moves
 * from the given position.
 *
 * @param {[number, number]} start
 * @return {Array<[number, number]>} possible moves
 * */
export function possibleMoves(start) {
  return moves.reduce(function (prevMoves, curMove) {
    if (validMove(start, curMove))
      return [...prevMoves, [start[0] + curMove[0], start[1] + curMove[1]]];
    else return prevMoves;
  }, []);
}

/**
 * Checks if given Move is within bounds of the
 * chessboard
 *
 * @param {[number, number]} start
 * @param {[number,number]} move
 * @return {boolean}
 * */
export function validMove(start, move) {
  const endX = start[0] + move[0];
  const endY = start[1] + move[1];
  return 0 <= endX && endX <= 7 && 0 <= endY && endY <= 7;
}

/**
 * Returns if positions are same.
 *
 * @param {[number, number]} pos1
 * @param {[number, number]} pos2
 * @return {boolean}
 * */
export function checkPosition(pos1, pos2) {
  return pos1[0] === pos2[0] && pos1[1] === pos2[1];
}

knightMoves([3, 3], [4, 3]);
