function findMaxVal(n, restrictions, diff) {
  const a = new Array(n).fill(Infinity);
  for (const [i, cap] of restrictions) a[i] = cap;
  a[0] = 0;
  for (let i = 1; i < n; i++) a[i] = Math.min(a[i], a[i - 1] + diff[i - 1]);
  for (let i = n - 2; i >= 0; i--) a[i] = Math.min(a[i], a[i + 1] + diff[i]);
  return a.reduce((x, y) => Math.max(x, y));
}

module.exports = { findMaxVal };
