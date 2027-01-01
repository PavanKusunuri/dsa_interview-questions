function numberOfDominantSubstrings(s) {
  const n = s.length;
  const zeros = [];
  for (let i = 0; i < n; i++) if (s[i] === '0') zeros.push(i);
  zeros.push(n);
  let total = 0;
  let first = 0;
  for (let start = 0; start < n; start++) {
    while (zeros[first] < start) first++;
    total += zeros[first] - start;
    for (let k = 1; k * k <= n && first + k - 1 < zeros.length - 1; k++) {
      const low = zeros[first + k - 1];
      const high = zeros[first + k];
      total += Math.max(0, high - Math.max(low, start + k * k + k - 1));
    }
  }
  return total;
}

module.exports = { numberOfDominantSubstrings };
