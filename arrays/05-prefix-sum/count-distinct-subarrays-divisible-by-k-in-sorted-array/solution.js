function numGoodSubarrays(nums, k) {
  const seen = new Map([[0, 1]]);
  let remainder = 0;
  let total = 0;
  let run = 0;
  nums.forEach((x, i) => {
    remainder = (remainder + x) % k;
    total += seen.get(remainder) ?? 0;
    seen.set(remainder, (seen.get(remainder) ?? 0) + 1);
    run++;
    if (nums[i + 1] === x) return;
    const step = x % k;
    let sum = 0;
    for (let size = 1; size <= run; size++) {
      sum = (sum + step) % k;
      if (sum === 0) total -= run - size;
    }
    run = 0;
  });
  return total;
}

module.exports = { numGoodSubarrays };
