function climbStairs(n, costs) {
  let [one, two, three] = [0, Infinity, Infinity];
  for (const c of costs) [one, two, three] = [c + Math.min(one + 1, two + 4, three + 9), one, two];
  return one;
}

module.exports = { climbStairs };
