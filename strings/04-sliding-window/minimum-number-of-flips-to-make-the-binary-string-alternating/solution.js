function minFlipsRotating(s) {
  const n = s.length;
  let mismatch = 0;
  let best = n;
  for (let i = 0; i < 2 * n; i++) {
    if (Number(s[i % n]) !== i % 2) mismatch++;
    if (i >= n && Number(s[(i - n) % n]) !== (i - n) % 2) mismatch--;
    if (i >= n - 1) best = Math.min(best, mismatch, n - mismatch);
  }
  return best;
}

module.exports = { minFlipsRotating };
