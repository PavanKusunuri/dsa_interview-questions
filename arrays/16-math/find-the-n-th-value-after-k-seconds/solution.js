function valueAfterKSeconds(n, k) {
  const row = new Array(n).fill(1);
  for (let second = 0; second < k; second++) {
    for (let i = 1; i < n; i++) row[i] = (row[i] + row[i - 1]) % 1000000007;
  }
  return row[n - 1];
}

module.exports = { valueAfterKSeconds };
