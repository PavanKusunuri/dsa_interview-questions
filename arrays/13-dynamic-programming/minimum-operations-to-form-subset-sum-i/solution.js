function minOperations(nums, sum) {
  let best = new Array(sum + 1).fill(Infinity);
  best[0] = 0;
  for (const x of nums) {
    const options = new Map();
    for (let value = x, cost = 0; value <= sum; value *= 2, cost++) options.set(value, cost);
    for (let value = x >> 1, cost = 1; value; value >>= 1, cost++) {
      if (value <= sum && cost < (options.get(value) ?? Infinity)) options.set(value, cost);
    }
    const grown = [...best];
    for (const [value, cost] of options) {
      for (let s = value; s <= sum; s++) grown[s] = Math.min(grown[s], best[s - value] + cost);
    }
    best = grown;
  }
  return best[sum] < Infinity ? best[sum] : -1;
}

module.exports = { minOperations };
