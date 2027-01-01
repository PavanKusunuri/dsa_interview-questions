function maxScore(s) {
  let zeros = 0;
  let ones = s.split('1').length - 1;
  let best = 0;
  for (let i = 0; i < s.length - 1; i++) {
    if (s[i] === '0') zeros++;
    else ones--;
    best = Math.max(best, zeros + ones);
  }
  return best;
}

module.exports = { maxScore };
