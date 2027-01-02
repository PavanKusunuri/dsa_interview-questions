function findOriginalArray(changed) {
  const count = new Map();
  for (const x of changed) count.set(x, (count.get(x) ?? 0) + 1);
  const result = [];
  for (const x of [...changed].sort((a, b) => a - b)) {
    if (!count.get(x)) continue;
    count.set(x, count.get(x) - 1);
    if (!count.get(2 * x)) return [];
    count.set(2 * x, count.get(2 * x) - 1);
    result.push(x);
  }
  return result;
}

module.exports = { findOriginalArray };
