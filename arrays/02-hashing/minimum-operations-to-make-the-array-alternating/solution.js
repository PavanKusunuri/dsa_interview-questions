function minimumOperations(nums) {
  const top = (parity) => {
    const count = new Map();
    for (let i = parity; i < nums.length; i += 2) count.set(nums[i], (count.get(nums[i]) ?? 0) + 1);
    return [...[...count].sort((a, b) => b[1] - a[1]).slice(0, 2), [0, 0]];
  };
  let keep = 0;
  for (const [x, a] of top(0)) {
    for (const [y, b] of top(1)) if (x !== y || x === 0) keep = Math.max(keep, a + b);
  }
  return nums.length - keep;
}

module.exports = { minimumOperations };
