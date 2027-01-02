function solve(nums, queries) {
  const MOD = 1000000007;
  const n = nums.length;
  const limit = Math.floor(Math.sqrt(n)) + 1;
  const tables = [null];
  for (let step = 1; step < limit; step++) {
    const table = [...nums];
    for (let i = n - step - 1; i >= 0; i--) table[i] = (table[i] + table[i + step]) % MOD;
    tables.push(table);
  }
  return queries.map(([x, y]) => {
    if (y < limit) return tables[y][x] % MOD;
    let total = 0;
    for (let i = x; i < n; i += y) total += nums[i];
    return total % MOD;
  });
}

module.exports = { solve };
