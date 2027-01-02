const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function maxValidSplits(nums) {
  const score = (a) => {
    const whole = a.reduce(gcd);
    let first = 0;
    for (let g = a[0]; g !== whole; ) g = gcd(g, a[++first]);
    let last = a.length - 1;
    for (let g = a[last]; g !== whole; ) g = gcd(g, a[--last]);
    return Math.max(0, last - first);
  };
  let best = score(nums);
  for (let i = 0; i < nums.length; i++) best = Math.max(best, score(nums.filter((_, j) => j !== i)));
  return best;
}

module.exports = { maxValidSplits };
