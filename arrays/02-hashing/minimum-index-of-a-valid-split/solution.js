function minimumIndex(nums) {
  const count = new Map();
  let value = nums[0];
  for (const x of nums) {
    count.set(x, (count.get(x) ?? 0) + 1);
    if (count.get(x) > count.get(value)) value = x;
  }
  const total = count.get(value);
  let left = 0;
  for (let i = 0; i + 1 < nums.length; i++) {
    if (nums[i] === value) left++;
    if (2 * left > i + 1 && 2 * (total - left) > nums.length - i - 1) return i;
  }
  return -1;
}

module.exports = { minimumIndex };
