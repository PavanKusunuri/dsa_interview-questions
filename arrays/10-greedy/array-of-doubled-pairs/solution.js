function canReorderDoubled(arr) {
  const count = new Map();
  for (const x of arr) count.set(x, (count.get(x) ?? 0) + 1);
  for (const x of [...count.keys()].sort((a, b) => Math.abs(a) - Math.abs(b))) {
    const need = count.get(x);
    if (!need) continue;
    if (need > (count.get(2 * x) ?? 0)) return false;
    count.set(2 * x, count.get(2 * x) - need);
  }
  return true;
}

module.exports = { canReorderDoubled };
