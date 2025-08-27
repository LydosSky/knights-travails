import test from "node:test";
import assert from "node:assert/strict";
import { checkPosition, possibleMoves, validMove } from "./knightMoves.js";

test("Testing Possible Moves", function () {
  assert.deepEqual(possibleMoves([0, 0]), [
    [1, 2],
    [2, 1],
  ]);
  assert.deepEqual(possibleMoves([3, 3]), [
    [4, 5],
    [5, 4],
    [5, 2],
    [4, 1],
    [2, 1],
    [1, 2],
    [1, 4],
    [2, 5],
  ]);
});

test("Validating the possible moves", function () {
  assert.strictEqual(validMove([0, 0], [1, 2]), true);
  assert.strictEqual(validMove([0, 0], [2, 1]), true);
  assert.strictEqual(validMove([0, 0], [2, -1]), false);
  assert.strictEqual(validMove([0, 0], [-2, -1]), false);
});

test("Comparing positions", function () {
  assert.strictEqual(checkPosition([0, 0], [0, 0]), true);
  assert.strictEqual(checkPosition([0, 0], [0, 1]), false);
});
