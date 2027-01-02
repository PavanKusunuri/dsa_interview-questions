function getSmallestString(s) {
  for (let i = 0; i + 1 < s.length; i++) {
    const a = Number(s[i]);
    const b = Number(s[i + 1]);
    if (a > b && a % 2 === b % 2) return s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2);
  }
  return s;
}

module.exports = { getSmallestString };
