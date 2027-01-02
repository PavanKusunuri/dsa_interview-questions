function minOperations(nums, k) {
  const costs = (parity) =>
    Array.from({ length: k }, (_, x) =>
      nums.reduce((total, v, i) => {
        if (i % 2 !== parity) return total;
        const gap = Math.abs((v % k) - x);
        return total + Math.min(gap, k - gap);
      }, 0),
    );
  const even = costs(0);
  const odd = costs(1);
  let best = Infinity;
  for (let x = 0; x < k; x++) for (let y = 0; y < k; y++) if (x !== y) best = Math.min(best, even[x] + odd[y]);
  return best;
}

module.exports = { minOperations };
