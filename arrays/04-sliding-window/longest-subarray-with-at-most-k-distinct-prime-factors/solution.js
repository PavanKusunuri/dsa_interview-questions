function longestSubarray(nums, k) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  const smallest = Array.from({ length: top + 1 }, (_, i) => i);
  for (let p = Math.floor(Math.sqrt(top)); p > 1; p--) {
    for (let m = p * p; m <= top; m += p) smallest[m] = p;
  }
  const factors = (x) => {
    const found = [];
    while (x > 1) {
      const p = smallest[x];
      found.push(p);
      while (x % p === 0) x /= p;
    }
    return found;
  };
  const count = new Map();
  let best = 0;
  let left = 0;
  nums.forEach((x, right) => {
    for (const p of factors(x)) count.set(p, (count.get(p) ?? 0) + 1);
    while (count.size > k) {
      for (const p of factors(nums[left])) {
        count.set(p, count.get(p) - 1);
        if (!count.get(p)) count.delete(p);
      }
      left++;
    }
    best = Math.max(best, right - left + 1);
  });
  return best;
}

module.exports = { longestSubarray };
