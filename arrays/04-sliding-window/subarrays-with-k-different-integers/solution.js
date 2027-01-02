function subarraysWithKDistinct(nums, k) {
  const atMost = (limit) => {
    const count = new Map();
    let left = 0;
    let total = 0;
    nums.forEach((x, right) => {
      if (!count.get(x)) limit--;
      count.set(x, (count.get(x) ?? 0) + 1);
      while (limit < 0) {
        const old = nums[left++];
        count.set(old, count.get(old) - 1);
        if (!count.get(old)) limit++;
      }
      total += right - left + 1;
    });
    return total;
  };
  return atMost(k) - atMost(k - 1);
}

module.exports = { subarraysWithKDistinct };
