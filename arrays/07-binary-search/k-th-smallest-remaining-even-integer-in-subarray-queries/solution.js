function kthRemainingInteger(nums, queries) {
  const evens = nums.filter((x) => x % 2 === 0);
  const count = [0];
  for (const x of nums) count.push(count[count.length - 1] + (x % 2 === 0 ? 1 : 0));
  return queries.map(([left, right, k]) => {
    const first = count[left];
    let low = first;
    let high = count[right + 1];
    while (low < high) {
      const mid = (low + high) >> 1;
      if (evens[mid] / 2 - (mid - first + 1) < k) low = mid + 1;
      else high = mid;
    }
    return 2 * (k + low - first);
  });
}

module.exports = { kthRemainingInteger };
