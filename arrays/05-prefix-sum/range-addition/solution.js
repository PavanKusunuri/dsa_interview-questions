function getModifiedArray(length, updates) {
  const change = new Array(length + 1).fill(0);
  for (const [start, end, inc] of updates) {
    change[start] += inc;
    change[end + 1] -= inc;
  }
  let total = 0;
  return change.slice(0, length).map((d) => (total += d));
}

module.exports = { getModifiedArray };
