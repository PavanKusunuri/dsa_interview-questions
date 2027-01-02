function twoSumLessThanK(nums, k) {
  const a = [...nums].sort((x, y) => x - y);
  let left = 0;
  let right = a.length - 1;
  let best = -1;
  while (left < right) {
    const total = a[left] + a[right];
    if (total < k) {
      best = Math.max(best, total);
      left++;
    } else right--;
  }
  return best;
}

module.exports = { twoSumLessThanK };
