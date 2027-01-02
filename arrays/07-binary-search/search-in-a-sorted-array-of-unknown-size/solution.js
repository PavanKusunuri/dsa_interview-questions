function search(reader, target) {
  // LeetCode passes an ArrayReader; the tests pass an array
  const get = Array.isArray(reader) ? (i) => reader[i] ?? 2147483647 : (i) => reader.get(i);
  let high = 1;
  while (get(high) < target) high *= 2;
  let low = 0;
  while (low <= high) {
    const mid = (low + high) >> 1;
    const value = get(mid);
    if (value === target) return mid;
    if (value < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

module.exports = { search };
