function maxXorSubsequences(nums) {
  const basis = new Array(31).fill(0);
  for (let x of nums) {
    while (x) {
      const high = 31 - Math.clz32(x);
      if (!basis[high]) {
        basis[high] = x;
        break;
      }
      x ^= basis[high];
    }
  }
  let best = 0;
  for (let i = 30; i >= 0; i--) best = Math.max(best, best ^ basis[i]);
  return best;
}

module.exports = { maxXorSubsequences };
