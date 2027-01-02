function minimumCost(nums, cost, k) {
  const values = [0];
  const weights = [0];
  nums.forEach((x, i) => {
    values.push(values[i] + x);
    weights.push(weights[i] + cost[i]);
  });
  const n = nums.length;
  const best = new Array(n + 1).fill(Infinity);
  best[0] = 0;
  for (let r = 1; r <= n; r++) {
    for (let l = 0; l < r; l++) {
      best[r] = Math.min(best[r], best[l] + values[r] * (weights[r] - weights[l]) + k * (weights[n] - weights[l]));
    }
  }
  return best[n];
}

module.exports = { minimumCost };
