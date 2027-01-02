function countHillValley(nums) {
  const s = nums.filter((x, i) => x !== nums[i - 1]);
  let total = 0;
  for (let i = 1; i + 1 < s.length; i++) if (s[i] > s[i - 1] === s[i] > s[i + 1]) total++;
  return total;
}

module.exports = { countHillValley };
