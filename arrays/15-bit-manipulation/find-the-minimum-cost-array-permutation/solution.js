function findPermutation(nums) {
  const n = nums.length;
  const memo = new Array((1 << n) * n).fill(-1);
  const rest = (mask, last) => {
    if (mask === (1 << n) - 1) return Math.abs(last - nums[0]);
    const key = mask * n + last;
    if (memo[key] >= 0) return memo[key];
    let best = Infinity;
    for (let j = 1; j < n; j++) {
      if (!((mask >> j) & 1)) best = Math.min(best, Math.abs(last - nums[j]) + rest(mask | (1 << j), j));
    }
    return (memo[key] = best);
  };
  const result = [0];
  let mask = 1;
  while (result.length < n) {
    const last = result[result.length - 1];
    for (let j = 1; j < n; j++) {
      if ((mask >> j) & 1 || Math.abs(last - nums[j]) + rest(mask | (1 << j), j) !== rest(mask, last)) continue;
      result.push(j);
      mask |= 1 << j;
      break;
    }
  }
  return result;
}

module.exports = { findPermutation };
