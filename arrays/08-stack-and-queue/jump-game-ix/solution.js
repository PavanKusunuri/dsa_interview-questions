function maxValue(nums) {
  const n = nums.length;
  const lowAfter = new Array(n + 1).fill(Infinity);
  for (let i = n - 1; i >= 0; i--) lowAfter[i] = Math.min(lowAfter[i + 1], nums[i]);
  const result = [];
  let top = 0;
  nums.forEach((x, i) => {
    top = Math.max(top, x);
    if (top <= lowAfter[i + 1]) {
      while (result.length <= i) result.push(top);
      top = 0;
    }
  });
  return result;
}

module.exports = { maxValue };
