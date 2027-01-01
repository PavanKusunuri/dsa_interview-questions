function kthDistinct(arr, k) {
  const count = new Map();
  for (const s of arr) count.set(s, (count.get(s) ?? 0) + 1);
  return arr.filter((s) => count.get(s) === 1)[k - 1] ?? '';
}

module.exports = { kthDistinct };
