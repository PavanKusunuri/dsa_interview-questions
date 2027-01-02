function getMaxLen(nums) {
  let positive = 0;
  let negative = 0;
  let best = 0;
  for (const x of nums) {
    if (x === 0) positive = negative = 0;
    else if (x > 0) [positive, negative] = [positive + 1, negative ? negative + 1 : 0];
    else [positive, negative] = [negative ? negative + 1 : 0, positive + 1];
    best = Math.max(best, positive);
  }
  return best;
}

module.exports = { getMaxLen };
