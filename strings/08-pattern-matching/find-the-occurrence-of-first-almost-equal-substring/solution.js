function minStartingIndex(s, pattern) {
  const zFunction = (text) => {
    const z = new Int32Array(text.length);
    for (let i = 1, left = 0, right = 0; i < text.length; i++) {
      if (i < right) z[i] = Math.min(right - i, z[i - left]);
      while (i + z[i] < text.length && text[z[i]] === text[i + z[i]]) z[i]++;
      if (i + z[i] > right) {
        left = i;
        right = i + z[i];
      }
    }
    return z;
  };
  const reverse = (x) => [...x].reverse().join('');
  const n = s.length;
  const m = pattern.length;
  const front = zFunction(`${pattern}#${s}`);
  const back = zFunction(`${reverse(pattern)}#${reverse(s)}`);
  for (let i = 0; i + m <= n; i++) {
    if (front[m + 1 + i] + back[m + 1 + n - i - m] >= m - 1) return i;
  }
  return -1;
}

module.exports = { minStartingIndex };
