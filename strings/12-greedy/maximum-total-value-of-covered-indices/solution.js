function maxTotal(nums, s) {
  let total = 0;
  const n = s.length;
  for (let i = 0; i < n; i++) {
    if (s[i] !== '1') continue;
    let j = i;
    let sum = 0;
    let low = Infinity;
    for (; j < n && s[j] === '1'; j++) {
      sum += nums[j];
      low = Math.min(low, nums[j]);
    }
    if (i) sum += nums[i - 1] - Math.min(low, nums[i - 1]);
    total += sum;
    i = j;
  }
  return total;
}

module.exports = { maxTotal };
