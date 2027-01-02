function findMinimumTime(tasks) {
  const on = new Array(2001).fill(false);
  let total = 0;
  for (let [start, end, duration] of [...tasks].sort((a, b) => a[1] - b[1])) {
    for (let t = start; t <= end; t++) if (on[t]) duration--;
    for (let t = end; duration > 0; t--) {
      if (on[t]) continue;
      on[t] = true;
      duration--;
      total++;
    }
  }
  return total;
}

module.exports = { findMinimumTime };
