function maximumStrongPairXor(nums) {
  const ordered = [...nums].sort((a, b) => a - b);
  let best = 0;
  for (let bit = 19; bit >= 0; bit--) {
    const wanted = (best >> bit) | 1;
    const latest = new Map();
    for (const y of ordered) {
      latest.set(y >> bit, y);
      const x = latest.get((y >> bit) ^ wanted);
      if (x !== undefined && 2 * x >= y) {
        best |= 1 << bit;
        break;
      }
    }
  }
  return best;
}

module.exports = { maximumStrongPairXor };
