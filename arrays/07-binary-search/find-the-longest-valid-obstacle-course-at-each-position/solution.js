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
function longestObstacleCourseAtEachPosition(obstacles) {
  const tails = [];
  return obstacles.map((x) => {
    const i = upperBound(tails, x);
    tails[i] = x;
    return i + 1;
  });
}

module.exports = { longestObstacleCourseAtEachPosition };
