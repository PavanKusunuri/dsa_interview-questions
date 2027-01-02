function profitableSchemes(n, minProfit, group, profit) {
  const MOD = 1000000007;
  const ways = Array.from({ length: n + 1 }, () => new Array(minProfit + 1).fill(0));
  ways[0][0] = 1;
  group.forEach((size, job) => {
    for (let people = n - size; people >= 0; people--) {
      for (let earned = minProfit; earned >= 0; earned--) {
        const target = Math.min(minProfit, earned + profit[job]);
        ways[people + size][target] = (ways[people + size][target] + ways[people][earned]) % MOD;
      }
    }
  });
  return ways.reduce((total, row) => (total + row[minProfit]) % MOD, 0);
}

module.exports = { profitableSchemes };
