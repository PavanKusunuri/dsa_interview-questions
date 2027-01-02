function waysToFillArray(queries) {
  const MOD = 1000000007;
  const top = Math.max(...queries.map(([n]) => n)) + 15;
  const choose = [];
  for (let i = 0; i < top; i++) {
    const row = [1];
    for (let j = 1; j < 15; j++) row.push(i ? (choose[i - 1][j - 1] + choose[i - 1][j]) % MOD : 0);
    choose.push(row);
  }
  const times = (a, b) => Number((BigInt(a) * BigInt(b)) % 1000000007n);
  return queries.map(([n, k]) => {
    let result = 1;
    for (let p = 2; k > 1; p++) {
      if (p * p > k) p = k;
      let exponent = 0;
      while (k % p === 0) {
        k /= p;
        exponent++;
      }
      if (exponent) result = times(result, choose[n - 1 + exponent][exponent]);
    }
    return result;
  });
}

module.exports = { waysToFillArray };
