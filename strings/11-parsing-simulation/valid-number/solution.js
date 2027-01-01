function isNumber(s) {
  let seenDigit = false;
  let seenDot = false;
  let seenExponent = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c >= '0' && c <= '9') seenDigit = true;
    else if (c === '+' || c === '-') {
      if (i > 0 && s[i - 1] !== 'e' && s[i - 1] !== 'E') return false;
    } else if (c === '.') {
      if (seenDot || seenExponent) return false;
      seenDot = true;
    } else if (c === 'e' || c === 'E') {
      if (seenExponent || !seenDigit) return false;
      seenExponent = true;
      seenDigit = false;
    } else return false;
  }
  return seenDigit;
}

module.exports = { isNumber };
