function maxScore(nums, maxVal) {
  const top = nums.reduce((a, b) => Math.max(a, b), maxVal);
  const freq = new Array(top + 1).fill(0);
  for (const x of nums) freq[x]++;
  const mu = new Array(top + 1).fill(0);
  mu[1] = 1;
  for (let i = 1; i <= top; i++) {
    if (mu[i]) for (let j = 2 * i; j <= top; j += i) mu[j] -= mu[i];
  }
  const shared = new Array(top + 1).fill(0);
  for (let d = 2; d <= top; d++) {
    if (!mu[d]) continue;
    let count = 0;
    for (let v = d; v <= top; v += d) count += freq[v];
    if (count) for (let v = d; v <= top; v += d) shared[v] -= mu[d] * count;
  }
  let best = -Infinity;
  for (let v = 1; v <= maxVal; v++) best = Math.max(best, v - Math.max(1, shared[v]));
  for (const x of nums) best = Math.max(best, x - (shared[x] - (x > 1 ? 1 : 0)));
  return best;
}

module.exports = { maxScore };
