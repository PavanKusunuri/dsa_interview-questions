function findMinimumTime(strength) {
  const n = strength.length;
  const cost = strength.map((s) => Array.from({ length: n }, (_, k) => Math.ceil(s / (k + 1))));
  const u = new Array(n + 1).fill(0);
  const v = new Array(n + 1).fill(0);
  const match = new Array(n + 1).fill(0);
  const way = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    match[0] = i;
    let column = 0;
    const slack = new Array(n + 1).fill(Infinity);
    const used = new Array(n + 1).fill(false);
    while (match[column]) {
      used[column] = true;
      const row = match[column];
      let delta = Infinity;
      let following = 0;
      for (let j = 1; j <= n; j++) {
        if (used[j]) continue;
        const current = cost[row - 1][j - 1] - u[row] - v[j];
        if (current < slack[j]) {
          slack[j] = current;
          way[j] = column;
        }
        if (slack[j] < delta) {
          delta = slack[j];
          following = j;
        }
      }
      for (let j = 0; j <= n; j++) {
        if (used[j]) {
          u[match[j]] += delta;
          v[j] -= delta;
        } else slack[j] -= delta;
      }
      column = following;
    }
    while (column) {
      const previous = way[column];
      match[column] = match[previous];
      column = previous;
    }
  }
  let total = 0;
  for (let j = 1; j <= n; j++) total += cost[match[j] - 1][j - 1];
  return total;
}

module.exports = { findMinimumTime };
