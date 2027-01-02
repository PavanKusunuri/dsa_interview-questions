function maximumRobots(chargeTimes, runningCosts, budget) {
  const window = [];
  let head = 0;
  let left = 0;
  let total = 0;
  let best = 0;
  runningCosts.forEach((cost, right) => {
    total += cost;
    while (window.length > head && chargeTimes[window[window.length - 1]] <= chargeTimes[right]) window.pop();
    window.push(right);
    while (window.length > head && chargeTimes[window[head]] + (right - left + 1) * total > budget) {
      total -= runningCosts[left];
      if (window[head] === left) head++;
      left++;
    }
    best = Math.max(best, right - left + 1);
  });
  return best;
}

module.exports = { maximumRobots };
