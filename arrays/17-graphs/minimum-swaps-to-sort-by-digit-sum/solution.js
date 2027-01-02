function minSwaps(nums) {
  const keys = nums.map((x) => [...String(x)].reduce((a, d) => a + Number(d), 0));
  const order = nums.map((_, i) => i).sort((a, b) => keys[a] - keys[b] || nums[a] - nums[b]);
  const seen = new Array(nums.length).fill(false);
  let cycles = 0;
  for (let start = 0; start < nums.length; start++) {
    if (seen[start]) continue;
    cycles++;
    for (let i = start; !seen[i]; i = order[i]) seen[i] = true;
  }
  return nums.length - cycles;
}

module.exports = { minSwaps };
