function minimumTimeToInitialState(word, k) {
  const n = word.length;
  const z = new Int32Array(n);
  for (let i = 1, left = 0, right = 0; i < n; i++) {
    if (i < right) z[i] = Math.min(right - i, z[i - left]);
    while (i + z[i] < n && word[z[i]] === word[i + z[i]]) z[i]++;
    if (i + z[i] > right) {
      left = i;
      right = i + z[i];
    }
  }
  for (let i = k; i < n; i += k) if (z[i] === n - i) return i / k;
  return Math.ceil(n / k);
}

module.exports = { minimumTimeToInitialState };
