function minCost(nums) {
  const n = nums.length;
  let best = new Array(n).fill(0);
  for (let i = n % 2 ? n : n - 1; i > 0; i -= 2) {
    const grown = new Array(n).fill(0);
    for (let carried = 0; carried < i; carried++) {
      const a = nums[carried];
      if (i >= n) grown[carried] = a;
      else if (i === n - 1) grown[carried] = Math.max(a, nums[i]);
      else {
        const b = nums[i];
        const c = nums[i + 1];
        grown[carried] = Math.min(
          Math.max(b, c) + best[carried],
          Math.max(a, c) + best[i],
          Math.max(a, b) + best[i + 1],
        );
      }
    }
    best = grown;
  }
  return best[0];
}

module.exports = { minCost };
