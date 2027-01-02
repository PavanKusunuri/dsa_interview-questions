function maxValue(nums) {
  let prefix = 0;
  const best = [-Infinity, -Infinity];
  let gain = 0;
  nums.forEach((x, r) => {
    const before = prefix;
    prefix += r % 2 ? -x : x;
    gain = Math.max(gain, 2 * (best[r % 2] - prefix));
    best[r % 2] = Math.max(best[r % 2], prefix);
    best[1 - (r % 2)] = Math.max(best[1 - (r % 2)], before);
  });
  return prefix + gain;
}

module.exports = { maxValue };
