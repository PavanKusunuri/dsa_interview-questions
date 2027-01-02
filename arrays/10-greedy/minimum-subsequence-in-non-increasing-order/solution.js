function minSubsequence(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  const result = [];
  let taken = 0;
  for (const x of [...nums].sort((a, b) => b - a)) {
    result.push(x);
    taken += x;
    if (taken * 2 > total) break;
  }
  return result;
}

module.exports = { minSubsequence };
