function minOperations(nums) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  const factor = Array.from({ length: top + 1 }, (_, i) => i);
  for (let p = Math.floor(Math.sqrt(top)); p > 1; p--) {
    for (let m = p * p; m <= top; m += p) factor[m] = p;
  }
  let operations = 0;
  let limit = Infinity;
  for (let i = nums.length - 1; i >= 0; i--) {
    let x = nums[i];
    if (x > limit) {
      x = factor[x];
      if (x > limit) return -1;
      operations++;
    }
    limit = x;
  }
  return operations;
}

module.exports = { minOperations };
