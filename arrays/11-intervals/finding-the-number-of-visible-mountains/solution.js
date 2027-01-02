function visibleMountains(peaks) {
  const intervals = peaks.map(([x, y]) => [x - y, x + y]).sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  let reach = -Infinity;
  let visible = 0;
  intervals.forEach(([start, end], i) => {
    if (end <= reach) return;
    reach = end;
    const next = intervals[i + 1];
    if (!next || next[0] !== start || next[1] !== end) visible++;
  });
  return visible;
}

module.exports = { visibleMountains };
