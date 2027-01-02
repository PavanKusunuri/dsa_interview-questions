function minimumCoins(prices) {
  const n = prices.length;
  const best = new Array(n + 2).fill(0);
  const queue = [];
  let head = 0;
  for (let i = n; i >= 1; i--) {
    if (2 * i >= n) best[i] = prices[i - 1];
    else {
      while (queue[head] > 2 * i + 1) head++;
      best[i] = prices[i - 1] + best[queue[head]];
    }
    while (queue.length > head && best[queue[queue.length - 1]] >= best[i]) queue.pop();
    queue.push(i);
  }
  return best[1];
}

module.exports = { minimumCoins };
