function findMaxValueOfEquation(points, k) {
  const window = [];
  let head = 0;
  let best = -Infinity;
  for (const [x, y] of points) {
    while (head < window.length && x - window[head][0] > k) head++;
    if (head < window.length) best = Math.max(best, x + y + window[head][1]);
    while (window.length > head && window[window.length - 1][1] <= y - x) window.pop();
    window.push([x, y - x]);
  }
  return best;
}

module.exports = { findMaxValueOfEquation };
