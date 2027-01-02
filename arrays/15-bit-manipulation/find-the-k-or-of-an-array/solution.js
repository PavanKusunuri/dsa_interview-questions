function findKOr(nums, k) {
  let result = 0;
  for (let bit = 0; bit < 31; bit++) {
    if (nums.filter((x) => (x >> bit) & 1).length >= k) result += 2 ** bit;
  }
  return result;
}

module.exports = { findKOr };
