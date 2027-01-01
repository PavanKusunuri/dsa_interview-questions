function minDeletions(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  const used = new Set();
  let deleted = 0;
  for (let n of Object.values(count)) {
    while (n && used.has(n)) {
      n--;
      deleted++;
    }
    used.add(n);
  }
  return deleted;
}

module.exports = { minDeletions };
