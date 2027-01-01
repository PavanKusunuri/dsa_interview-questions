function findRepeatedDnaSequences(s) {
  const seen = new Set();
  const repeated = new Set();
  for (let i = 0; i + 10 <= s.length; i++) {
    const window = s.slice(i, i + 10);
    (seen.has(window) ? repeated : seen).add(window);
  }
  return [...repeated];
}

module.exports = { findRepeatedDnaSequences };
