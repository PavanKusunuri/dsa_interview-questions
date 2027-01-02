function minimumDifference(nums, k) {
  let ending = new Set();
  let best = Infinity;
  for (const x of nums) {
    const next = new Set([x]);
    for (const v of ending) next.add(v | x);
    for (const v of next) best = Math.min(best, Math.abs(k - v));
    ending = next;
  }
  return best;
}

module.exports = { minimumDifference };
