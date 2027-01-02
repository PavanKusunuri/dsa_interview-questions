function incremovableSubarrayCount(nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j <= nums.length; j++) {
      const rest = [...nums.slice(0, i), ...nums.slice(j)];
      if (rest.every((x, at) => at === 0 || x > rest[at - 1])) total++;
    }
  }
  return total;
}

module.exports = { incremovableSubarrayCount };
