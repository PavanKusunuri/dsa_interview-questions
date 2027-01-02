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
function jobScheduling(startTime, endTime, profit) {
  const order = endTime.map((_, i) => i).sort((a, b) => endTime[a] - endTime[b]);
  const ends = [0];
  const best = [0];
  for (const i of order) {
    const total = best[upperBound(ends, startTime[i]) - 1] + profit[i];
    if (total > best[best.length - 1]) {
      ends.push(endTime[i]);
      best.push(total);
    }
  }
  return best[best.length - 1];
}

module.exports = { jobScheduling };
