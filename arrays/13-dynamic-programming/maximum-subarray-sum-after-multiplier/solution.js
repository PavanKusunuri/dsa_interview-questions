function maxSubarraySum(nums, k) {
  const solve = (change) => {
    let before = -Infinity;
    let during = -Infinity;
    let after = -Infinity;
    let best = -Infinity;
    for (const x of nums) {
      [during, after, before] = [
        change(x) + Math.max(0, before, during),
        x + Math.max(after, during),
        x + Math.max(0, before),
      ];
      best = Math.max(best, during, after);
    }
    return best;
  };
  let answer = Math.max(solve((x) => x * k), solve((x) => Math.trunc(x / k)));
  for (const part of [nums.slice(0, -1), nums.slice(1)]) {
    let running = -Infinity;
    for (const x of part) {
      running = x + Math.max(0, running);
      answer = Math.max(answer, running);
    }
  }
  return answer + 0;
}

module.exports = { maxSubarraySum };
