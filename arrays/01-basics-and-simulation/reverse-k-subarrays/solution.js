function reverseSubarrays(nums, k) {
  const size = nums.length / k;
  const result = [];
  for (let start = 0; start < nums.length; start += size) {
    result.push(...nums.slice(start, start + size).reverse());
  }
  return result;
}

module.exports = { reverseSubarrays };
