function checkIfCanBreak(s1, s2) {
  const a = [...s1].sort();
  const b = [...s2].sort();
  return a.every((c, i) => c >= b[i]) || a.every((c, i) => c <= b[i]);
}

module.exports = { checkIfCanBreak };
