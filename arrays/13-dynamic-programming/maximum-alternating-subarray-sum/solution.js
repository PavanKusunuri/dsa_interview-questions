function maximumAlternatingSubarraySum(nums) {
  let plus = -Infinity;
  let minus = -Infinity;
  let best = -Infinity;
  for (const x of nums) {
    [plus, minus] = [Math.max(x, minus + x), plus - x];
    best = Math.max(best, plus, minus);
  }
  return best;
}

module.exports = { maximumAlternatingSubarraySum };
