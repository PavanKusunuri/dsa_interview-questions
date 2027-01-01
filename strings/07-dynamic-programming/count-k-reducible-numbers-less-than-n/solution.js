function countKReducibleNumbers(s, k) {
  const mod = 1000000007;
  const n = s.length;
  const steps = new Array(n + 1).fill(0);
  for (let c = 2; c <= n; c++) steps[c] = 1 + steps[c.toString(2).split('1').length - 1];
  const rows = [[1]];
  for (let i = 1; i < n; i++) {
    const row = [1];
    for (let j = 1; j < i; j++) row.push((rows[i - 1][j - 1] + rows[i - 1][j]) % mod);
    row.push(1);
    rows.push(row);
  }
  let total = 0;
  let ones = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] !== '1') continue;
    const free = n - i - 1;
    for (let extra = 0; extra <= free; extra++) {
      const c = ones + extra;
      if (c && steps[c] < k) total = (total + rows[free][extra]) % mod;
    }
    ones++;
  }
  return total;
}

module.exports = { countKReducibleNumbers };
