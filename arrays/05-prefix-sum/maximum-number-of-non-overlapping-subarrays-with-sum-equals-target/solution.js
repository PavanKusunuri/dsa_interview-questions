function maxNonOverlapping(nums, target) {
  let seen = new Set([0]);
  let prefix = 0;
  let count = 0;
  for (const x of nums) {
    prefix += x;
    if (seen.has(prefix - target)) {
      count++;
      seen = new Set();
    }
    seen.add(prefix);
  }
  return count;
}

module.exports = { maxNonOverlapping };
