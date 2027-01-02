function earliestFinishTime(landStartTime, landDuration, waterStartTime, waterDuration) {
  const soonest = (starts, durations, ready) =>
    starts.reduce((low, s, i) => Math.min(low, Math.max(ready, s) + durations[i]), Infinity);
  const land = soonest(landStartTime, landDuration, 0);
  const water = soonest(waterStartTime, waterDuration, 0);
  return Math.min(
    soonest(waterStartTime, waterDuration, land),
    soonest(landStartTime, landDuration, water),
  );
}

module.exports = { earliestFinishTime };
