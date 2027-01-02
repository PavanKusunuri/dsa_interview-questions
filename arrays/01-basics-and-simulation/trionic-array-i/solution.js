function isTrionic(nums) {
  const n = nums.length;
  let i = 0;
  const [p, q, last] = [1, -1, 1].map((sign) => {
    while (i + 1 < n && (nums[i + 1] - nums[i]) * sign > 0) i++;
    return i;
  });
  return 0 < p && p < q && q < last && last === n - 1;
}

module.exports = { isTrionic };
