function minOperations(nums, sum) {
  const limit = 2 * Math.max(sum, 500);
  let best = new Array(sum + 1).fill(Infinity);
  best[0] = 0;
  for (const x of nums) {
    const cost = new Map([[x, 0]]);
    const queue = [x];
    for (const value of queue) {
      for (const after of [2 * value, value >> 1]) {
        if (after <= 0 || after > limit || cost.has(after)) continue;
        cost.set(after, cost.get(value) + 1);
        queue.push(after);
      }
    }
    const grown = [...best];
    for (const [value, steps] of cost) {
      for (let s = value; s <= sum; s++) grown[s] = Math.min(grown[s], best[s - value] + steps);
    }
    best = grown;
  }
  return best[sum] < Infinity ? best[sum] : -1;
}

module.exports = { minOperations };
