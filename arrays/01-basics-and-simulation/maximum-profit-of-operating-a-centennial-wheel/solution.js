function minOperationsMaxProfit(customers, boardingCost, runningCost) {
  let waiting = 0;
  let profit = 0;
  let best = 0;
  let answer = -1;
  for (let turn = 0; turn < customers.length || waiting; turn++) {
    waiting += customers[turn] ?? 0;
    const boarded = Math.min(4, waiting);
    waiting -= boarded;
    profit += boarded * boardingCost - runningCost;
    if (profit > best) {
      best = profit;
      answer = turn + 1;
    }
  }
  return answer;
}

module.exports = { minOperationsMaxProfit };
