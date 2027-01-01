function minimumPartition(s, k) {
  let parts = 1;
  let value = 0;
  for (const c of s) {
    const d = Number(c);
    if (d > k) return -1;
    value = value * 10 + d;
    if (value > k) {
      parts++;
      value = d;
    }
  }
  return parts;
}

module.exports = { minimumPartition };
