function bagOfTokensScore(tokens, power) {
  const s = [...tokens].sort((a, b) => a - b);
  let low = 0;
  let high = s.length - 1;
  let score = 0;
  let best = 0;
  while (low <= high) {
    if (power >= s[low]) {
      power -= s[low++];
      best = Math.max(best, ++score);
    } else if (score) {
      power += s[high--];
      score--;
    } else break;
  }
  return best;
}

module.exports = { bagOfTokensScore };
