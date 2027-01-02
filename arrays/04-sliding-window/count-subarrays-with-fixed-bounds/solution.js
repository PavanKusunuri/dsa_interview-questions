function countSubarrays(nums, minK, maxK) {
  let total = 0;
  let bad = -1;
  let low = -1;
  let high = -1;
  nums.forEach((x, i) => {
    if (x < minK || x > maxK) bad = i;
    if (x === minK) low = i;
    if (x === maxK) high = i;
    total += Math.max(0, Math.min(low, high) - bad);
  });
  return total;
}

module.exports = { countSubarrays };
