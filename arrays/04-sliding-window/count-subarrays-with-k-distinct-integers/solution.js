function countSubarrays(nums, k, m) {
  const wide = new Map();
  const narrow = new Map();
  const strong = new Map();
  const add = (map, x, step) => {
    const c = (map.get(x) ?? 0) + step;
    if (c) map.set(x, c);
    else map.delete(x);
    return c;
  };
  let a = 0;
  let b = 0;
  let c = 0;
  let enough = 0;
  let total = 0;
  for (const x of nums) {
    add(wide, x, 1);
    add(narrow, x, 1);
    if (add(strong, x, 1) === m) enough++;
    while (wide.size > k) add(wide, nums[a++], -1);
    while (narrow.size >= k) add(narrow, nums[b++], -1);
    while (enough >= k) if (add(strong, nums[c++], -1) === m - 1) enough--;
    if (wide.size === k) total += Math.max(0, Math.min(b, c) - a);
  }
  return total;
}

module.exports = { countSubarrays };
