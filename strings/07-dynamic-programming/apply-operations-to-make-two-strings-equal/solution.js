function minOperationsToEqual(s1, s2, x) {
  const where = [];
  for (let i = 0; i < s1.length; i++) if (s1[i] !== s2[i]) where.push(i);
  if (where.length % 2) return -1;
  if (!where.length) return 0;
  let before = 0;
  let current = x;
  for (let i = 1; i < where.length; i++) {
    const next = Math.min(current + x, before + 2 * (where[i] - where[i - 1]));
    before = current;
    current = next;
  }
  return current / 2;
}

module.exports = { minOperationsToEqual };
