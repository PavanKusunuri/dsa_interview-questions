function waysToReachTarget(target, types) {
  const ways = new Array(target + 1).fill(0);
  ways[0] = 1;
  for (const [count, marks] of types) {
    for (let t = target; t >= marks; t--) {
      for (let used = 1; used <= count && used * marks <= t; used++) {
        ways[t] = (ways[t] + ways[t - used * marks]) % 1000000007;
      }
    }
  }
  return ways[target];
}

module.exports = { waysToReachTarget };
