function distinctNumbers(nums, k) {
  const count = new Map();
  const result = [];
  nums.forEach((x, i) => {
    count.set(x, (count.get(x) ?? 0) + 1);
    if (i >= k) {
      const gone = nums[i - k];
      count.set(gone, count.get(gone) - 1);
      if (!count.get(gone)) count.delete(gone);
    }
    if (i >= k - 1) result.push(count.size);
  });
  return result;
}

module.exports = { distinctNumbers };
