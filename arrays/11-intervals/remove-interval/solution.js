function removeInterval(intervals, toBeRemoved) {
  const [low, high] = toBeRemoved;
  const result = [];
  for (const [start, end] of intervals) {
    if (start < low) result.push([start, Math.min(end, low)]);
    if (end > high) result.push([Math.max(start, high), end]);
  }
  return result;
}

module.exports = { removeInterval };
