function minAvailableDuration(slots1, slots2, duration) {
  const a = [...slots1].sort((x, y) => x[0] - y[0]);
  const b = [...slots2].sort((x, y) => x[0] - y[0]);
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    const start = Math.max(a[i][0], b[j][0]);
    if (Math.min(a[i][1], b[j][1]) - start >= duration) return [start, start + duration];
    if (a[i][1] < b[j][1]) i++;
    else j++;
  }
  return [];
}

module.exports = { minAvailableDuration };
