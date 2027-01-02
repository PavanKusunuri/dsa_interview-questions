function dieSimulator(n, rollMax) {
  const MOD = 1000000007;
  const ends = Array.from({ length: 6 }, () => new Array(n + 1).fill(0));
  const total = new Array(n + 1).fill(0);
  total[0] = 1;
  for (let length = 1; length <= n; length++) {
    for (let face = 0; face < 6; face++) {
      let count = total[length - 1];
      const past = length - 1 - rollMax[face];
      // remove sequences that would make the run one too long
      if (past >= 0) count -= total[past] - (past ? ends[face][past] : 0);
      ends[face][length] = ((count % MOD) + MOD) % MOD;
    }
    total[length] = ends.reduce((sum, row) => (sum + row[length]) % MOD, 0);
  }
  return total[n];
}

module.exports = { dieSimulator };
