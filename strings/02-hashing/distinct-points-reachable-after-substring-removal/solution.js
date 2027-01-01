function distinctPoints(s, k) {
  const step = { U: [0, 1], D: [0, -1], L: [-1, 0], R: [1, 0] };
  let x = 0;
  let y = 0;
  const seen = new Set();
  for (let i = 0; i < s.length; i++) {
    x += step[s[i]][0];
    y += step[s[i]][1];
    if (i >= k) {
      x -= step[s[i - k]][0];
      y -= step[s[i - k]][1];
    }
    if (i >= k - 1) seen.add(`${x},${y}`);
  }
  return seen.size;
}

module.exports = { distinctPoints };
