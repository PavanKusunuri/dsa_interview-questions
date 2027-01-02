function minOperations(nums, target) {
  if (nums.reduce((a, b) => a + b, 0) < target) return -1;
  const count = new Array(33).fill(0);
  for (const x of nums) count[Math.round(Math.log2(x))]++;
  let operations = 0;
  for (let bit = 0; bit < 31; bit++) {
    if ((target >> bit) & 1) {
      let j = bit;
      while (!count[j]) j++;
      while (j > bit) {
        count[j]--;
        count[--j] += 2;
        operations++;
      }
      count[bit]--;
    }
    count[bit + 1] += Math.floor(count[bit] / 2);
  }
  return operations;
}

module.exports = { minOperations };
