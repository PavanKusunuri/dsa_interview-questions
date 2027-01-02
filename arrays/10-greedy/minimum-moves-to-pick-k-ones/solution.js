function minimumMoves(nums, k, maxChanges) {
  let run = 0;
  let longest = 0;
  for (const x of nums) {
    run = x ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  const near = Math.min(longest, 3, k);
  if (near + maxChanges >= k) return Math.max(0, near - 1) + 2 * (k - near);
  const positions = [...nums.keys()].filter((i) => nums[i]);
  const prefix = [0];
  for (const p of positions) prefix.push(prefix[prefix.length - 1] + p);
  const need = k - maxChanges;
  let best = Infinity;
  for (let left = 0; left + need <= positions.length; left++) {
    const mid = left + (need >> 1);
    const gather = prefix[left + need] - prefix[mid + (need % 2)] - (prefix[mid] - prefix[left]);
    best = Math.min(best, gather);
  }
  return best + 2 * maxChanges;
}

module.exports = { minimumMoves };
