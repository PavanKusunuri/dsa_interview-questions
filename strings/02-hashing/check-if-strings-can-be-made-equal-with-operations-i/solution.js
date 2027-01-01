function canBeEqualFour(s1, s2) {
  const group = (s, p) => [s[p], s[p + 2]].sort().join('');
  return group(s1, 0) === group(s2, 0) && group(s1, 1) === group(s2, 1);
}

module.exports = { canBeEqualFour };
