function maximumLength(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  const ones = count.get(1) ?? 0;
  let best = Math.max(1, ones % 2 ? ones : ones - 1);
  for (const base of count.keys()) {
    if (base === 1) continue;
    let x = base;
    let length = 0;
    while (count.get(x) >= 2) {
      length += 2;
      x *= x;
    }
    best = Math.max(best, count.has(x) ? length + 1 : length - 1);
  }
  return best;
}

module.exports = { maximumLength };
