function minOperations(nums, locked, k) {
  const n = nums.length;
  const needed = new Set();
  let top = 0;
  for (let i = 0; i < n - 1; i++) {
    top = Math.max(top, nums[i]);
    if (top > i + 1) needed.add(i).add(i + 1);
  }
  const unlocks = [...needed].reduce((total, i) => total + locked[i], 0);
  if (unlocks > k) return -1;
  const tree = new Array(n + 1).fill(0);
  let swaps = 0;
  nums.forEach((x, seen) => {
    let below = 0;
    for (let i = x; i > 0; i &= i - 1) below += tree[i];
    swaps += seen - below;
    for (let i = x; i <= n; i += i & -i) tree[i]++;
  });
  return swaps + unlocks;
}

module.exports = { minOperations };
