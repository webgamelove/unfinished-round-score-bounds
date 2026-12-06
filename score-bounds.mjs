export function scoreBounds(roundScores, { floor, ceiling }) {
  if (!Number.isFinite(floor) || !Number.isFinite(ceiling) || floor > ceiling) {
    throw new RangeError('Expected finite, ordered round limits');
  }

  let lockedTotal = 0;
  let remaining = 0;

  for (const score of roundScores) {
    if (score === null) {
      remaining += 1;
      continue;
    }
    if (!Number.isFinite(score) || score < floor || score > ceiling) {
      throw new RangeError('Expected a score within the round limits or null');
    }
    lockedTotal += score;
  }

  return {
    lockedTotal,
    remaining,
    minimum: lockedTotal + remaining * floor,
    maximum: lockedTotal + remaining * ceiling,
  };
}
