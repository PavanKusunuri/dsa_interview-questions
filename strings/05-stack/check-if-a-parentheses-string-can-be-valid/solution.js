function canBeValid(s, locked) {
  if (s.length % 2) return false;
  let low = 0;
  let high = 0;
  for (let i = 0; i < s.length; i++) {
    const fixed = locked[i] === '1';
    low += fixed && s[i] === '(' ? 1 : -1;
    high += fixed && s[i] === ')' ? -1 : 1;
    if (high < 0) return false;
    if (low < 0) low += 2;
  }
  return low === 0;
}

module.exports = { canBeValid };
