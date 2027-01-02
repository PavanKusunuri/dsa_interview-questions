function minOrAfterOperations(nums, k) {
  let mask = 0;
  let result = 0;
  for (let bit = 29; bit >= 0; bit--) {
    mask |= 1 << bit;
    let current = -1;
    let merges = 0;
    for (const x of nums) {
      current &= x & mask;
      if (current) merges++;
      else current = -1;
    }
    if (merges > k) {
      result |= 1 << bit;
      mask ^= 1 << bit;
    }
  }
  return result;
}

module.exports = { minOrAfterOperations };
