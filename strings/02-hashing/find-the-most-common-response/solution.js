function findCommonResponse(responses) {
  const count = new Map();
  for (const day of responses) for (const w of new Set(day)) count.set(w, (count.get(w) ?? 0) + 1);
  let best = '';
  let most = 0;
  for (const [w, n] of count) {
    if (n > most || (n === most && w < best)) {
      best = w;
      most = n;
    }
  }
  return best;
}

module.exports = { findCommonResponse };
