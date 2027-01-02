function medianOfUniquenessArray(nums) {
  const n = nums.length;
  const half = Math.ceil((n * (n + 1)) / 4);
  const atMost = (d) => {
    const count = new Map();
    let left = 0;
    let total = 0;
    nums.forEach((x, right) => {
      count.set(x, (count.get(x) ?? 0) + 1);
      while (count.size > d) {
        const old = nums[left++];
        count.set(old, count.get(old) - 1);
        if (!count.get(old)) count.delete(old);
      }
      total += right - left + 1;
    });
    return total;
  };
  let low = 1;
  let high = new Set(nums).size;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (atMost(mid) >= half) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { medianOfUniquenessArray };
