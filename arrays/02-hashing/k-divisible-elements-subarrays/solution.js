function countDistinct(nums, k, p) {
  const seen = new Set();
  for (let i = 0; i < nums.length; i++) {
    let divisible = 0;
    let key = '';
    for (let j = i; j < nums.length; j++) {
      if (nums[j] % p === 0) divisible++;
      if (divisible > k) break;
      key += `${nums[j]},`;
      seen.add(key);
    }
  }
  return seen.size;
}

module.exports = { countDistinct };
