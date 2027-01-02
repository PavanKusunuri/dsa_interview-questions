function stoneGameIX(stones) {
  const count = [0, 0, 0];
  for (const s of stones) count[s % 3]++;
  if (count[0] % 2 === 0) return count[1] > 0 && count[2] > 0;
  return Math.abs(count[1] - count[2]) > 2;
}

module.exports = { stoneGameIX };
