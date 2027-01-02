function minArraySum(nums) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  const smallest = new Array(top + 1).fill(0);
  for (const d of [...new Set(nums)].sort((a, b) => a - b)) {
    for (let m = d; m <= top; m += d) if (!smallest[m]) smallest[m] = d;
  }
  return nums.reduce((total, x) => total + smallest[x], 0);
}

module.exports = { minArraySum };
