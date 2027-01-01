function checkValidString(s) {
  let low = 0;
  let high = 0;
  for (const c of s) {
    low += c === '(' ? 1 : -1;
    high += c === ')' ? -1 : 1;
    if (high < 0) return false;
    low = Math.max(low, 0);
  }
  return low === 0;
}

module.exports = { checkValidString };
