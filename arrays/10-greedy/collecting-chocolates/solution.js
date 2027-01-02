function minCost(nums, x) {
  const n = nums.length;
  const best = [...nums];
  let answer = best.reduce((a, b) => a + b, 0);
  for (let turns = 1; turns < n; turns++) {
    let total = turns * x;
    for (let i = 0; i < n; i++) {
      best[i] = Math.min(best[i], nums[(i - turns + n) % n]);
      total += best[i];
    }
    answer = Math.min(answer, total);
  }
  return answer;
}

module.exports = { minCost };
