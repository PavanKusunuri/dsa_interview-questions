function rangeAddQueries(n, queries) {
  const change = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  for (const [r1, c1, r2, c2] of queries) {
    change[r1][c1]++;
    change[r1][c2 + 1]--;
    change[r2 + 1][c1]--;
    change[r2 + 1][c2 + 1]++;
  }
  const above = new Array(n).fill(0);
  return Array.from({ length: n }, (_, r) => {
    let running = 0;
    for (let c = 0; c < n; c++) {
      running += change[r][c];
      above[c] += running;
    }
    return [...above];
  });
}

module.exports = { rangeAddQueries };
