function repeatedStringMatch(a, b) {
  const times = Math.ceil(b.length / a.length);
  for (const extra of [0, 1]) {
    if (a.repeat(times + extra).includes(b)) return times + extra;
  }
  return -1;
}

module.exports = { repeatedStringMatch };
