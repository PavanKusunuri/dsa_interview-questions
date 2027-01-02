function perfectPairs(nums) {
  const s = nums.map(Math.abs).sort((a, b) => a - b);
  let total = 0;
  for (let left = 0, right = 0; right < s.length; right++) {
    while (s[right] > 2 * s[left]) left++;
    total += right - left;
  }
  return total;
}

module.exports = { perfectPairs };
