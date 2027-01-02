function minMaxSubarraySum(nums, k) {
  const maxima = (values) => {
    const a = [...values, Infinity];
    const stack = [];
    let total = 0n;
    a.forEach((x, i) => {
      while (stack.length && a[stack[stack.length - 1]] <= x) {
        const j = stack.pop();
        const p = Math.min(j - (stack.length ? stack[stack.length - 1] : -1), k);
        const q = Math.min(i - j, k);
        const over = p + q - 1 - k;
        const count = p * q - (over > 0 ? (over * (over + 1)) / 2 : 0);
        total += BigInt(a[j]) * BigInt(count);
      }
      stack.push(i);
    });
    return total;
  };
  return Number(maxima(nums) - maxima(nums.map((x) => -x)));
}

module.exports = { minMaxSubarraySum };
