function maxFreeTime(eventTime, k, startTime, endTime) {
  const gaps = [startTime[0]];
  for (let i = 1; i < startTime.length; i++) gaps.push(startTime[i] - endTime[i - 1]);
  gaps.push(eventTime - endTime[endTime.length - 1]);
  let window = 0;
  let best = 0;
  gaps.forEach((gap, i) => {
    window += gap - (i > k ? gaps[i - k - 1] : 0);
    best = Math.max(best, window);
  });
  return best;
}

module.exports = { maxFreeTime };
