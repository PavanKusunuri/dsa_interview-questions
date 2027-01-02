function minimumDistance(nums) {
  const last = new Map();
  let best = -1;
  nums.forEach((x, i) => {
    const [before, previous] = last.get(x) ?? [-1, -1];
    if (before >= 0 && (best < 0 || 2 * (i - before) < best)) best = 2 * (i - before);
    last.set(x, [previous, i]);
  });
  return best;
}

module.exports = { minimumDistance };
