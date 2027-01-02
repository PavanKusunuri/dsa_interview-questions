function maxSubarray(nums) {
  const count = new Array(1001).fill(0);
  const clashes = (v) => {
    for (let a = 1; a <= 500; a++) {
      if (!count[a]) continue;
      if (count[a + v] || (a < v && count[v - a] > (2 * a === v ? 1 : 0))) return true;
    }
    return false;
  };
  let best = 0;
  let left = 0;
  nums.forEach((v, right) => {
    while (clashes(v)) count[nums[left++]]--;
    count[v]++;
    best = Math.max(best, right - left + 1);
  });
  return best;
}

module.exports = { maxSubarray };
