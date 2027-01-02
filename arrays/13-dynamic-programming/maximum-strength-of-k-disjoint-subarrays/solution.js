function maximumStrength(nums, k) {
  const inside = new Array(k + 1).fill(-Infinity);
  const outside = new Array(k + 1).fill(-Infinity);
  outside[0] = 0;
  for (const x of nums) {
    for (let j = k; j > 0; j--) {
      const weight = (k - j + 1) * (j % 2 ? 1 : -1);
      inside[j] = Math.max(inside[j], outside[j - 1]) + weight * x;
      outside[j] = Math.max(outside[j], inside[j]);
    }
  }
  return outside[k];
}

module.exports = { maximumStrength };
