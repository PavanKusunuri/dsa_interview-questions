function countDivisibleByLastDigit(s) {
  const dp = Array.from({ length: 10 }, (_, d) => new Array(d).fill(0));
  let total = 0;
  for (const c of s) {
    const x = Number(c);
    for (let d = 1; d < 10; d++) {
      const next = new Array(d).fill(0);
      next[x % d] = 1;
      dp[d].forEach((count, r) => (next[(r * 10 + x) % d] += count));
      dp[d] = next;
    }
    if (x) total += dp[x][0];
  }
  return total;
}

module.exports = { countDivisibleByLastDigit };
