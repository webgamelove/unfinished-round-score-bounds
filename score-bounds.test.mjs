import assert from 'node:assert/strict';
import test from 'node:test';

import { scoreBounds } from './score-bounds.mjs';

const roundLimits = { floor: -3, ceiling: 10 };

test('seven unresolved slots span both possible extremes', () => {
  assert.deepEqual(scoreBounds(Array(7).fill(null), roundLimits), {
    lockedTotal: 0, remaining: 7, minimum: -21, maximum: 70,
  });
});

test('locking a loss preserves the lower bound and narrows the upper bound', () => {
  const scores = [-3, 6, null, null, 10, null, -2];
  assert.deepEqual(scoreBounds(scores, roundLimits), {
    lockedTotal: 11, remaining: 3, minimum: 2, maximum: 41,
  });

  scores[2] = -3;
  assert.deepEqual(scoreBounds(scores, roundLimits), {
    lockedTotal: 8, remaining: 2, minimum: 2, maximum: 28,
  });
});

test('a finished negative total is retained at both endpoints', () => {
  assert.deepEqual(scoreBounds([-3, -2, -1, 1, -3, -2, -1], roundLimits), {
    lockedTotal: -11, remaining: 0, minimum: -11, maximum: -11,
  });
});

test('out-of-range or omitted scores fail before a bound is returned', () => {
  for (const score of [-4, 11, undefined]) {
    assert.throws(() => scoreBounds([score], roundLimits), RangeError);
  }
});
