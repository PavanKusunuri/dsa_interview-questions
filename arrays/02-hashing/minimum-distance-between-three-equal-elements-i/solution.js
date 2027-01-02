function minimumDistance(nums) {
  const positions = new Map();
  let best = -1;
  nums.forEach((x, i) => {
    if (!positions.has(x)) positions.set(x, []);
    const where = positions.get(x);
    where.push(i);
    if (where.length >= 3) {
      const span = 2 * (i - where[where.length - 3]);
      best = best < 0 ? span : Math.min(best, span);
    }
  });
  return best;
}

module.exports = { minimumDistance };
