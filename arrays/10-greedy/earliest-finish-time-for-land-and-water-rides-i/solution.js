function earliestFinishTime(landStartTime, landDuration, waterStartTime, waterDuration) {
  const order = (starts, durations, laterStarts, laterDurations) => {
    const first = starts.reduce((low, s, i) => Math.min(low, s + durations[i]), Infinity);
    return laterStarts.reduce((low, s, i) => Math.min(low, Math.max(first, s) + laterDurations[i]), Infinity);
  };
  return Math.min(
    order(landStartTime, landDuration, waterStartTime, waterDuration),
    order(waterStartTime, waterDuration, landStartTime, landDuration),
  );
}

module.exports = { earliestFinishTime };
