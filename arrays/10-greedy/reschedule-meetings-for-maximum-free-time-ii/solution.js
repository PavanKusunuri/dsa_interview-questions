function maxFreeTime(eventTime, startTime, endTime) {
  const gaps = [startTime[0]];
  for (let i = 1; i < startTime.length; i++) gaps.push(startTime[i] - endTime[i - 1]);
  gaps.push(eventTime - endTime[endTime.length - 1]);
  const largest = gaps.map((g, i) => [g, i]).sort((a, b) => b[0] - a[0]).slice(0, 3);
  let best = 0;
  startTime.forEach((start, i) => {
    const length = endTime[i] - start;
    const fits = largest.some(([g, j]) => j !== i && j !== i + 1 && g >= length);
    best = Math.max(best, gaps[i] + gaps[i + 1] + (fits ? length : 0));
  });
  return best;
}

module.exports = { maxFreeTime };
