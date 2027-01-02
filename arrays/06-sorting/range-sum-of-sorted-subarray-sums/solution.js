function rangeSum(nums, n, left, right) {
  const sums = new Float64Array((n * (n + 1)) / 2);
  let at = 0;
  for (let i = 0; i < n; i++) {
    let total = 0;
    for (let j = i; j < n; j++) sums[at++] = total += nums[j];
  }
  sums.sort();
  let result = 0;
  for (let i = left - 1; i < right; i++) result = (result + sums[i]) % 1000000007;
  return result;
}

module.exports = { rangeSum };
