function numberOfCombinations(num) {
  const mod = 1000000007;
  const n = num.length;
  const total = Array.from({ length: n + 1 }, () => new Int32Array(n + 1));
  for (let end = 1; end <= n; end++) {
    const row = total[end];
    for (let length = 1; length <= end; length++) {
      const start = end - length;
      let ways = 0;
      if (num[start] !== '0') {
        if (start === 0) ways = 1;
        else {
          ways = total[start][Math.min(length - 1, start)];
          if (length <= start && num.slice(start - length, start) <= num.slice(start, end)) {
            ways += total[start][length] - total[start][length - 1] + mod;
          }
        }
      }
      row[length] = (row[length - 1] + (ways % mod)) % mod;
    }
  }
  return total[n][n];
}

module.exports = { numberOfCombinations };
