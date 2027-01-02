function findMaximumXOR(nums) {
  let best = 0;
  for (let bit = 30; bit >= 0; bit--) {
    const prefixes = new Set(nums.map((x) => x >>> bit));
    best *= 2;
    const candidate = best + 1;
    for (const p of prefixes) {
      if (prefixes.has((candidate ^ p) >>> 0)) {
        best = candidate;
        break;
      }
    }
  }
  return best;
}

module.exports = { findMaximumXOR };
