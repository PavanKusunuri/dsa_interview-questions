const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function maxScore(nums) {
  const size = nums.length;
  const g = nums.map((a) => nums.map((b) => gcd(a, b)));
  const best = new Array(1 << size).fill(0);
  for (let mask = 0; mask < 1 << size; mask++) {
    let used = 0;
    for (let i = 0; i < size; i++) used += (mask >> i) & 1;
    if (used % 2) continue;
    const step = used / 2 + 1;
    for (let i = 0; i < size; i++) {
      if ((mask >> i) & 1) continue;
      for (let j = i + 1; j < size; j++) {
        if ((mask >> j) & 1) continue;
        const next = mask | (1 << i) | (1 << j);
        best[next] = Math.max(best[next], best[mask] + step * g[i][j]);
      }
    }
  }
  return best[(1 << size) - 1];
}

module.exports = { maxScore };
