function minimizeArrayValue(nums) {
  let total = 0;
  let best = 0;
  nums.forEach((x, i) => {
    total += x;
    best = Math.max(best, Math.ceil(total / (i + 1)));
  });
  return best;
}

module.exports = { minimizeArrayValue };
