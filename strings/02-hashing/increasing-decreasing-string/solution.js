function sortString(s) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  const order = [...count.keys()].sort();
  const reversed = [...order].reverse();
  let result = '';
  while (result.length < s.length) {
    for (const sweep of [order, reversed]) {
      for (const c of sweep) {
        if (count.get(c)) {
          result += c;
          count.set(c, count.get(c) - 1);
        }
      }
    }
  }
  return result;
}

module.exports = { sortString };
