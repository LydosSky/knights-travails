import test from "node:test";
import assert from "node:assert/strict";
import { knightMoves, possibleMoves } from "./knightMoves.js";

test("Testing Posibble Moves", function () {
  assert.deepEqual(possibleMoves([0, 0]), [
    [2, 1],
    [1, 2],
  ]);
  assert.deepEqual(possibleMoves([3, 3]), [
    [5, 4],
    [4, 5],
    [2, 5],
    [1, 4],
    [1, 2],
    [2, 2],
    [4, 1],
    [5, 2],
  ]);
});
