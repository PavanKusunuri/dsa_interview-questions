function guessMajority(reader) {
  // LeetCode passes an ArrayReader; the tests pass an array
  const plain = Array.isArray(reader);
  const n = plain ? reader.length : reader.length();
  const query = plain
    ? (a, b, c, d) => {
        const ones = reader[a] + reader[b] + reader[c] + reader[d];
        return ones === 0 || ones === 4 ? 4 : ones === 2 ? 0 : 2;
      }
    : (a, b, c, d) => reader.query(a, b, c, d);
  const base = query(0, 1, 2, 3);
  let same = 1;
  const different = [];
  for (let i = 4; i < n; i++) {
    if (query(0, 1, 2, i) === base) same++;
    else different.push(i);
  }
  const reference = query(0, 1, 2, 4);
  [[1, 2, 3, 4], [0, 2, 3, 4], [0, 1, 3, 4]].forEach((swapped, i) => {
    if (query(...swapped) === reference) same++;
    else different.push(i);
  });
  if (same === different.length) return -1;
  return same > different.length ? 3 : different[0];
}

module.exports = { guessMajority };
