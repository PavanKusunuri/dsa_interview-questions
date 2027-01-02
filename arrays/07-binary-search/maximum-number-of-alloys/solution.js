function maxNumberOfAlloys(n, k, budget, composition, stock, cost) {
  let best = 0;
  for (const machine of composition) {
    let low = best;
    let high = 3e8;
    while (low < high) {
      const mid = Math.ceil((low + high) / 2);
      let spend = 0;
      for (let j = 0; j < n; j++) spend += Math.max(0, machine[j] * mid - stock[j]) * cost[j];
      if (spend <= budget) low = mid;
      else high = mid - 1;
    }
    best = low;
  }
  return best;
}

module.exports = { maxNumberOfAlloys };
