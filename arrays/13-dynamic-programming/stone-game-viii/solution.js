function stoneGameVIII(stones) {
  const prefix = [...stones];
  for (let i = 1; i < prefix.length; i++) prefix[i] += prefix[i - 1];
  let best = prefix[prefix.length - 1];
  for (let i = stones.length - 2; i > 0; i--) best = Math.max(best, prefix[i] - best);
  return best;
}

module.exports = { stoneGameVIII };
