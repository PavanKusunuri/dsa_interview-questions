function reductionOperations(nums) {
  const s = [...nums].sort((a, b) => a - b);
  let levels = 0;
  let total = 0;
  for (let i = 1; i < s.length; i++) {
    if (s[i] !== s[i - 1]) levels++;
    total += levels;
  }
  return total;
}

module.exports = { reductionOperations };
