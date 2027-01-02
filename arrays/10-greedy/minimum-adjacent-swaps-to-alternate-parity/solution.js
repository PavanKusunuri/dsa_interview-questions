function minSwaps(nums) {
  const evens = [...nums.keys()].filter((i) => nums[i] % 2 === 0);
  const e = evens.length;
  if (Math.abs(2 * e - nums.length) > 1) return -1;
  let best = Infinity;
  for (const [start, needed] of [[0, Math.ceil(nums.length / 2)], [1, Math.floor(nums.length / 2)]]) {
    if (e === needed) best = Math.min(best, evens.reduce((total, p, i) => total + Math.abs(p - (start + 2 * i)), 0));
  }
  return best;
}

module.exports = { minSwaps };
