function maximumLength(nums) {
  const odd = nums.filter((x) => x % 2).length;
  let alternating = 0;
  let want = nums[0] % 2;
  for (const x of nums) {
    if (x % 2 !== want) continue;
    alternating++;
    want ^= 1;
  }
  return Math.max(odd, nums.length - odd, alternating);
}

module.exports = { maximumLength };
