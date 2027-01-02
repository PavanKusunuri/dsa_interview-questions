function repeatedNTimes(nums) {
  const seen = new Set();
  for (const x of nums) {
    if (seen.has(x)) return x;
    seen.add(x);
  }
}

module.exports = { repeatedNTimes };
