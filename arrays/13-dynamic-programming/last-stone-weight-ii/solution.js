function lastStoneWeightII(stones) {
  const total = stones.reduce((a, b) => a + b, 0);
  let reach = 1n;
  for (const s of stones) reach |= reach << BigInt(s);
  for (let t = Math.floor(total / 2); ; t--) {
    if ((reach >> BigInt(t)) & 1n) return total - 2 * t;
  }
}

module.exports = { lastStoneWeightII };
