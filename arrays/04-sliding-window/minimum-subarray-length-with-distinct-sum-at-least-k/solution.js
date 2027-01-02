function minLength(nums, k) {
  const count = new Map();
  let total = 0;
  let left = 0;
  let best = Infinity;
  nums.forEach((x, right) => {
    if (!count.get(x)) total += x;
    count.set(x, (count.get(x) ?? 0) + 1);
    while (total >= k) {
      best = Math.min(best, right - left + 1);
      const old = nums[left++];
      count.set(old, count.get(old) - 1);
      if (!count.get(old)) total -= old;
    }
  });
  return best < Infinity ? best : -1;
}

module.exports = { minLength };
