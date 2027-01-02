function minimumOperations(nums) {
  const best = [0, 0, 0];
  for (const x of nums) best[x - 1] = Math.max(...best.slice(0, x)) + 1;
  return nums.length - Math.max(...best);
}

module.exports = { minimumOperations };
