function maxSum(nums) {
  const best = new Map();
  let answer = -1;
  for (const x of nums) {
    const d = Math.max(...String(x));
    if (best.has(d)) answer = Math.max(answer, best.get(d) + x);
    best.set(d, Math.max(best.get(d) ?? 0, x));
  }
  return answer;
}

module.exports = { maxSum };
