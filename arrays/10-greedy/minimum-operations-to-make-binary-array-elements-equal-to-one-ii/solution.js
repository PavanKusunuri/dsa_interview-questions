function minOperations(nums) {
  let flips = 0;
  for (const x of nums) if (x === flips % 2) flips++;
  return flips;
}

module.exports = { minOperations };
