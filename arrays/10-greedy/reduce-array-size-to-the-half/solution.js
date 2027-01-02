function minSetSize(arr) {
  const count = new Map();
  for (const x of arr) count.set(x, (count.get(x) ?? 0) + 1);
  let removed = 0;
  let used = 0;
  for (const c of [...count.values()].sort((a, b) => b - a)) {
    used++;
    removed += c;
    if (removed * 2 >= arr.length) break;
  }
  return used;
}

module.exports = { minSetSize };
