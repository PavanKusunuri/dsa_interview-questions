function keypadSequence(sentence) {
  const groups = ['ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ'];
  const table = { ' ': '0' };
  groups.forEach((group, k) => {
    [...group].forEach((c, i) => (table[c] = String(k + 2).repeat(i + 1)));
  });
  return [...sentence].map((c) => table[c]).join('');
}

module.exports = { keypadSequence };
