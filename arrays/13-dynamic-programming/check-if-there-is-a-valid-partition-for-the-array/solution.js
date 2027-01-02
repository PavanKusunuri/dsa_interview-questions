function validPartition(nums) {
  const n = nums.length;
  const ok = new Array(n + 1).fill(false);
  ok[0] = true;
  for (let i = 2; i <= n; i++) {
    const a = nums[i - 1];
    const b = nums[i - 2];
    const c = nums[i - 3];
    const two = a === b && ok[i - 2];
    const three = i >= 3 && ((a === b && b === c) || (a - 1 === b && a - 2 === c)) && ok[i - 3];
    ok[i] = two || three;
  }
  return ok[n];
}

module.exports = { validPartition };
