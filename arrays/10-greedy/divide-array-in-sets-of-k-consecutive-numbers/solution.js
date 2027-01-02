function isPossibleDivide(nums, k) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  for (const x of [...count.keys()].sort((a, b) => a - b)) {
    const need = count.get(x);
    if (!need) continue;
    for (let value = x; value < x + k; value++) {
      if ((count.get(value) ?? 0) < need) return false;
      count.set(value, count.get(value) - need);
    }
  }
  return true;
}

module.exports = { isPossibleDivide };
