function hasSpecialSubstring(s, k) {
  return s.match(/(.)\1*/g).some((run) => run.length === k);
}

module.exports = { hasSpecialSubstring };
