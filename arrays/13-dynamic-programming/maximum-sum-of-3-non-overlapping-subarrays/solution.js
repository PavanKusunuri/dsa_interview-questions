function maxSumOfThreeSubarrays(nums, k) {
  const sums = [];
  let window = 0;
  for (let i = 0; i < nums.length; i++) {
    window += nums[i] - (i >= k ? nums[i - k] : 0);
    if (i >= k - 1) sums.push(window);
  }
  const n = sums.length;
  const left = new Array(n).fill(0);
  const right = new Array(n).fill(n - 1);
  for (let i = 1; i < n; i++) left[i] = sums[i] > sums[left[i - 1]] ? i : left[i - 1];
  for (let i = n - 2; i >= 0; i--) right[i] = sums[i] >= sums[right[i + 1]] ? i : right[i + 1];
  let best = null;
  let most = -1;
  for (let m = k; m < n - k; m++) {
    const total = sums[left[m - k]] + sums[m] + sums[right[m + k]];
    if (total > most) {
      most = total;
      best = [left[m - k], m, right[m + k]];
    }
  }
  return best;
}

module.exports = { maxSumOfThreeSubarrays };
