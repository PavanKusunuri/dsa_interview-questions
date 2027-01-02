function maxSumMinProduct(nums) {
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  const stack = [];
  let best = 0n;
  for (let i = 0; i <= nums.length; i++) {
    const x = i < nums.length ? nums[i] : 0;
    while (stack.length && nums[stack[stack.length - 1]] >= x) {
      const low = nums[stack.pop()];
      const left = stack.length ? stack[stack.length - 1] + 1 : 0;
      const value = BigInt(low) * BigInt(prefix[i] - prefix[left]);
      if (value > best) best = value;
    }
    stack.push(i);
  }
  return Number(best % 1000000007n);
}

module.exports = { maxSumMinProduct };
