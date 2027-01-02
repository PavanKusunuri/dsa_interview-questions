function maximumLength(nums, k) {
  const ending = new Map();
  const best = new Array(k + 1).fill(0);
  for (const x of nums) {
    if (!ending.has(x)) ending.set(x, new Array(k + 1).fill(0));
    const row = ending.get(x);
    for (let j = k; j > 0; j--) {
      row[j] = Math.max(row[j], best[j - 1]) + 1;
      best[j] = Math.max(best[j], row[j]);
    }
    row[0]++;
    best[0] = Math.max(best[0], row[0]);
  }
  return Math.max(...best);
}

module.exports = { maximumLength };
