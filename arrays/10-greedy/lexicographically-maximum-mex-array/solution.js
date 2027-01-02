function maximumMEX(nums) {
  const n = nums.length;
  const rest = new Array(n).fill(0);
  const present = new Array(n + 2).fill(false);
  for (let i = n - 1, mex = 0; i >= 0; i--) {
    if (nums[i] <= n) present[nums[i]] = true;
    while (present[mex]) mex++;
    rest[i] = mex;
  }
  const result = [];
  const mark = new Array(n + 1).fill(-1);
  for (let i = 0; i < n; ) {
    const target = rest[i];
    let need = target;
    if (!target) i++;
    while (need) {
      const x = nums[i++];
      if (x < target && mark[x] !== result.length) {
        mark[x] = result.length;
        need--;
      }
    }
    result.push(target);
  }
  return result;
}

module.exports = { maximumMEX };
