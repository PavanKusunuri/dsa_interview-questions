function aggregateTimeSeries(series1, series2) {
  let i = 0;
  let j = 0;
  const result = [];
  while (i < series1.length || j < series2.length) {
    const [s, x] = series1[i] ?? [Infinity, 0];
    const [t, y] = series2[j] ?? [Infinity, 0];
    const time = Math.min(s, t);
    result.push([time, x + y]);
    if (s === time) i++;
    if (t === time) j++;
  }
  return result;
}

module.exports = { aggregateTimeSeries };
