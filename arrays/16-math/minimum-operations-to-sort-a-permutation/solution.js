function minOperations(nums) {
  const n = nums.length;
  const steps = (direction) =>
    nums.every((x, i) => (((direction * (nums[(i + 1) % n] - x)) % n) + n) % n === 1 % n);
  const options = [];
  if (steps(1)) {
    const p = nums.indexOf(0);
    options.push(p, n - p + 2);
  }
  if (steps(-1)) {
    const q = nums.indexOf(n - 1);
    options.push(q + 1, ((n - q) % n) + 1);
  }
  return options.length ? Math.min(...options) : -1;
}

module.exports = { minOperations };
