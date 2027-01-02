function insert(intervals, newInterval) {
  let [start, end] = newInterval;
  const before = [];
  const after = [];
  for (const [a, b] of intervals) {
    if (b < start) before.push([a, b]);
    else if (a > end) after.push([a, b]);
    else {
      start = Math.min(start, a);
      end = Math.max(end, b);
    }
  }
  return [...before, [start, end], ...after];
}

module.exports = { insert };
