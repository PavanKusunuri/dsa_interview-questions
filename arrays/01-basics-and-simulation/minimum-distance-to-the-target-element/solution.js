function getMinDistance(nums, target, start) {
  let best = Infinity;
  nums.forEach((x, i) => x === target && (best = Math.min(best, Math.abs(i - start))));
  return best;
}

module.exports = { getMinDistance };
