function uniqueLetterString(s) {
  const positions = new Map();
  [...s].forEach((c, i) => {
    if (!positions.has(c)) positions.set(c, [-1]);
    positions.get(c).push(i);
  });
  let total = 0;
  for (const index of positions.values()) {
    index.push(s.length);
    for (let k = 1; k < index.length - 1; k++) {
      total += (index[k] - index[k - 1]) * (index[k + 1] - index[k]);
    }
  }
  return total;
}

module.exports = { uniqueLetterString };
