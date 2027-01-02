function subsequenceCount(nums) {
  if (!nums.some((x) => x % 2)) return 0;
  let result = 1;
  for (let i = 1; i < nums.length; i++) result = (result * 2) % 1000000007;
  return result;
}

module.exports = { subsequenceCount };
