function minCost(nums, queries) {
  const n = nums.length;
  const closest = (i) => {
    if (i === 0) return 1;
    if (i === n - 1 || nums[i] - nums[i - 1] <= nums[i + 1] - nums[i]) return i - 1;
    return i + 1;
  };
  const ahead = [0];
  const back = [0];
  for (let i = 0; i < n - 1; i++) {
    const gap = nums[i + 1] - nums[i];
    ahead.push(ahead[i] + (closest(i) === i + 1 ? 1 : gap));
    back.push(back[i] + (closest(i + 1) === i ? 1 : gap));
  }
  return queries.map(([l, r]) => (l <= r ? ahead[r] - ahead[l] : back[l] - back[r]));
}

module.exports = { minCost };
