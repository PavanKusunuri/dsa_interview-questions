function lengthOfLIS(nums, k) {
  const size = 1 << Math.max(...nums).toString(2).length;
  const tree = new Array(2 * size).fill(0);
  let best = 0;
  for (const x of nums) {
    let length = 0;
    for (let low = Math.max(0, x - k) + size, high = x + size; low < high; low >>= 1, high >>= 1) {
      if (low & 1) length = Math.max(length, tree[low++]);
      if (high & 1) length = Math.max(length, tree[--high]);
    }
    length++;
    best = Math.max(best, length);
    for (let i = x + size; i; i >>= 1) tree[i] = Math.max(tree[i], length);
  }
  return best;
}

module.exports = { lengthOfLIS };
