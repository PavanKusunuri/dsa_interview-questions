function countStableSubarrays(nums, queries) {
  const n = nums.length;
  const total = [0];
  let start = 0;
  for (let i = 0; i < n; i++) {
    if (i && nums[i] < nums[i - 1]) start = i;
    total.push(total[i] + i - start + 1);
  }
  const end = new Array(n).fill(n - 1);
  for (let i = n - 2; i >= 0; i--) end[i] = nums[i] <= nums[i + 1] ? end[i + 1] : i;
  return queries.map(([left, right]) => {
    const stop = Math.min(end[left], right);
    const first = stop - left + 1;
    return (first * (first + 1)) / 2 + total[right + 1] - total[stop + 1];
  });
}

module.exports = { countStableSubarrays };
