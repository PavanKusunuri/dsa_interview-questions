function minimumSeconds(nums) {
  const first = new Map();
  const last = new Map();
  const gap = new Map();
  nums.forEach((x, i) => {
    if (!first.has(x)) first.set(x, i);
    else gap.set(x, Math.max(gap.get(x) ?? 0, i - last.get(x)));
    last.set(x, i);
  });
  let best = Infinity;
  for (const [x, start] of first) {
    best = Math.min(best, Math.max(gap.get(x) ?? 0, start + nums.length - last.get(x)) >> 1);
  }
  return best;
}

module.exports = { minimumSeconds };
