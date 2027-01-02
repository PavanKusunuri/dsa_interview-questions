function maxBalancedSubarray(nums) {
  const first = new Map([['0,0', -1]]);
  let x = 0;
  let balance = 0;
  let best = 0;
  nums.forEach((v, i) => {
    x ^= v;
    balance += v % 2 ? 1 : -1;
    const key = `${x},${balance}`;
    if (first.has(key)) best = Math.max(best, i - first.get(key));
    else first.set(key, i);
  });
  return best;
}

module.exports = { maxBalancedSubarray };
