function findPoisonedDuration(timeSeries, duration) {
  let total = duration;
  for (let i = 1; i < timeSeries.length; i++) total += Math.min(timeSeries[i] - timeSeries[i - 1], duration);
  return total;
}

module.exports = { findPoisonedDuration };
