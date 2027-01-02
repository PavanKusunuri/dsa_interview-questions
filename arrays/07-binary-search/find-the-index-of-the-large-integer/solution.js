function getIndex(reader) {
  // LeetCode passes an ArrayReader; the tests pass an array
  const plain = Array.isArray(reader);
  const total = (l, r) => reader.slice(l, r + 1).reduce((a, b) => a + b, 0);
  const compare = plain ? (l, r, x, y) => Math.sign(total(l, r) - total(x, y)) : (l, r, x, y) => reader.compareSub(l, r, x, y);
  let low = 0;
  let high = (plain ? reader.length : reader.length()) - 1;
  while (low < high) {
    const third = Math.floor((high - low + 2) / 3);
    const result = compare(low, low + third - 1, low + third, low + 2 * third - 1);
    if (result > 0) high = low + third - 1;
    else if (result < 0) {
      high = low + 2 * third - 1;
      low += third;
    } else low += 2 * third;
  }
  return low;
}

module.exports = { getIndex };
