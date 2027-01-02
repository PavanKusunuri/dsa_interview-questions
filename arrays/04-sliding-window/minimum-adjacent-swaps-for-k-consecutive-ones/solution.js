function minMoves(nums, k) {
  const shifted = [];
  nums.forEach((x, i) => x && shifted.push(i - shifted.length));
  const prefix = [0];
  for (const x of shifted) prefix.push(prefix[prefix.length - 1] + x);
  let best = Infinity;
  for (let left = 0; left + k <= shifted.length; left++) {
    const mid = left + (k >> 1);
    const median = shifted[mid];
    const below = median * (mid - left) - (prefix[mid] - prefix[left]);
    const above = prefix[left + k] - prefix[mid + 1] - median * (left + k - mid - 1);
    best = Math.min(best, below + above);
  }
  return best;
}

module.exports = { minMoves };
