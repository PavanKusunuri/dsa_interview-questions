const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function maxScore(nums) {
  const score = (a) => (a.length ? a.reduce(gcd) * a.reduce((l, x) => (l / gcd(l, x)) * x, 1) : 0);
  let best = score(nums);
  for (let i = 0; i < nums.length; i++) best = Math.max(best, score(nums.filter((_, j) => j !== i)));
  return best;
}

module.exports = { maxScore };
