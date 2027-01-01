function minRunLength(s, numOps) {
  const runs = s.match(/(.)\1*/g).map((run) => run.length);
  let mismatch = 0;
  for (let i = 0; i < s.length; i++) if (Number(s[i]) !== i % 2) mismatch++;
  const possible = (length) => {
    if (length === 1) return Math.min(mismatch, s.length - mismatch) <= numOps;
    return runs.reduce((t, r) => t + Math.floor(r / (length + 1)), 0) <= numOps;
  };
  let low = 1;
  let high = s.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (possible(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minRunLength };
