function maximumLength(nums, k) {
  const residues = nums.map((x) => x % k);
  let best = 0;
  for (let total = 0; total < k; total++) {
    const length = new Array(k).fill(0);
    for (const r of residues) {
      length[r] = length[(total - r + k) % k] + 1;
      best = Math.max(best, length[r]);
    }
  }
  return best;
}

module.exports = { maximumLength };
