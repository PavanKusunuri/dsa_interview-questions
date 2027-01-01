function findMinDifference(timePoints) {
  const minutes = timePoints
    .map((t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3)))
    .sort((a, b) => a - b);
  minutes.push(minutes[0] + 1440);
  let best = 1440;
  for (let i = 1; i < minutes.length; i++) best = Math.min(best, minutes[i] - minutes[i - 1]);
  return best;
}

module.exports = { findMinDifference };
