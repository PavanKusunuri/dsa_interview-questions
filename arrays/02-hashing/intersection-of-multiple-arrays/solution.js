function intersection(nums) {
  let common = nums[0];
  for (const row of nums.slice(1)) {
    const here = new Set(row);
    common = common.filter((x) => here.has(x));
  }
  return [...common].sort((a, b) => a - b);
}

module.exports = { intersection };
