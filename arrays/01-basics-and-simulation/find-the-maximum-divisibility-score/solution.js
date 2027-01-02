function maxDivScore(nums, divisors) {
  let best = 0;
  let bestScore = -1;
  for (const d of divisors) {
    const score = nums.filter((x) => x % d === 0).length;
    if (score > bestScore || (score === bestScore && d < best)) {
      best = d;
      bestScore = score;
    }
  }
  return best;
}

module.exports = { maxDivScore };
