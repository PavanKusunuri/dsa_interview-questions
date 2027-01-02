function maxProduct(nums) {
  const largest = nums.reduce((a, b) => Math.max(a, b));
  const size = 1 << largest.toString(2).length;
  const best = new Int32Array(size);
  for (const x of nums) best[x] = x;
  for (let step = 1; step < size; step *= 2) {
    for (let mask = 0; mask < size; mask++) {
      if (mask & step) best[mask] = Math.max(best[mask], best[mask ^ step]);
    }
  }
  return nums.reduce((top, x) => Math.max(top, x * best[(size - 1) ^ x]), 0);
}

module.exports = { maxProduct };
