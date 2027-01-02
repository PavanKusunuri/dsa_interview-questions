function maximumLength(nums, k) {
  const ending = Array.from({ length: k + 1 }, () => new Map());
  const best = new Array(k + 1).fill(0);
  for (const x of nums) {
    for (let j = k; j >= 0; j--) {
      const length = Math.max(ending[j].get(x) ?? 0, j ? best[j - 1] : 0) + 1;
      ending[j].set(x, length);
      best[j] = Math.max(best[j], length);
    }
  }
  return best[k];
}

module.exports = { maximumLength };
