function minPartitionCost(s, encCost, flatCost) {
  const ones = [0];
  for (const c of s) ones.push(ones[ones.length - 1] + (c === '1' ? 1 : 0));
  const solve = (low, high) => {
    const length = high - low;
    const x = ones[high] - ones[low];
    let best = x ? length * x * encCost : flatCost;
    if (length % 2 === 0) {
      const mid = (low + high) / 2;
      best = Math.min(best, solve(low, mid) + solve(mid, high));
    }
    return best;
  };
  return solve(0, s.length);
}

module.exports = { minPartitionCost };
