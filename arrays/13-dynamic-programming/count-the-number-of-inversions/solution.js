function numberOfPermutations(n, requirements) {
  const MOD = 1000000007;
  const need = new Map(requirements);
  const top = Math.max(...need.values());
  let ways = new Array(top + 1).fill(0);
  ways[0] = 1;
  for (let i = 0; i < n; i++) {
    let window = 0;
    ways = ways.map((v, j) => {
      window = (window + v - (j > i ? ways[j - i - 1] : 0) + MOD) % MOD;
      return window;
    });
    if (need.has(i)) ways = ways.map((v, j) => (j === need.get(i) ? v : 0));
  }
  return ways[need.get(n - 1)];
}

module.exports = { numberOfPermutations };
