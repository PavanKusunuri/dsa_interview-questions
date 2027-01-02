function getLength(nums) {
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    const count = new Map();
    const times = new Map();
    for (let j = i; j < nums.length; j++) {
      const c = count.get(nums[j]) ?? 0;
      if (c) {
        times.set(c, times.get(c) - 1);
        if (!times.get(c)) times.delete(c);
      }
      count.set(nums[j], c + 1);
      times.set(c + 1, (times.get(c + 1) ?? 0) + 1);
      let balanced = count.size === 1;
      if (!balanced && times.size === 2) {
        const [a, b] = times.keys();
        balanced = a === 2 * b || b === 2 * a;
      }
      if (balanced) best = Math.max(best, j - i + 1);
    }
  }
  return best;
}

module.exports = { getLength };
