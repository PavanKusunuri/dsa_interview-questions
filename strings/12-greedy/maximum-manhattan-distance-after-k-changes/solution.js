function maxDistanceAfterChanges(s, k) {
  const step = { E: [1, 0], W: [-1, 0], N: [0, 1], S: [0, -1] };
  let x = 0;
  let y = 0;
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    x += step[s[i]][0];
    y += step[s[i]][1];
    best = Math.max(best, Math.min(i + 1, Math.abs(x) + Math.abs(y) + 2 * k));
  }
  return best;
}

module.exports = { maxDistanceAfterChanges };
