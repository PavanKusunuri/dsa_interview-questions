// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function maxWalls(robots, distance, walls) {
  const bots = robots.map((p, i) => [p, distance[i]]).sort((a, b) => a[0] - b[0]);
  const sorted = [...walls].sort((a, b) => a - b);
  const count = (low, high) => Math.max(0, upperBound(sorted, high) - lowerBound(sorted, low));
  let left = count(bots[0][0] - bots[0][1], bots[0][0] - 1);
  let right = 0;
  for (let i = 1; i < bots.length; i++) {
    const [p, d] = bots[i - 1];
    const [q, e] = bots[i];
    const gap = count(p + 1, q - 1);
    const ahead = count(p + 1, Math.min(p + d, q - 1));
    const behind = count(Math.max(q - e, p + 1), q - 1);
    [left, right] = [Math.max(left + behind, right + Math.min(gap, ahead + behind)), Math.max(left, right + ahead)];
  }
  const [last, reach] = bots[bots.length - 1];
  const atRobots = bots.reduce((total, [p]) => total + count(p, p), 0);
  return Math.max(left, right + count(last + 1, last + reach)) + atRobots;
}

module.exports = { maxWalls };
