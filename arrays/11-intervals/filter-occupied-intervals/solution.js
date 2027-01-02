function filterOccupiedIntervals(occupiedIntervals, freeStart, freeEnd) {
  const merged = [];
  for (const [start, end] of [...occupiedIntervals].sort((a, b) => a[0] - b[0])) {
    const last = merged[merged.length - 1];
    if (last && start <= last[1] + 1) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
  }
  const result = [];
  for (const [start, end] of merged) {
    if (start < freeStart) result.push([start, Math.min(end, freeStart - 1)]);
    if (end > freeEnd) result.push([Math.max(start, freeEnd + 1), end]);
  }
  return result;
}

module.exports = { filterOccupiedIntervals };
