function constructGridLayout(n, edges) {
  const adjacent = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adjacent[u].push(v);
    adjacent[v].push(u);
  }
  const degree = adjacent.map((a) => a.length);
  const corner = degree.indexOf(degree.reduce((a, b) => Math.min(a, b)));
  const row = [corner];
  const used = new Set(row);
  const add = (v) => {
    row.push(v);
    used.add(v);
  };
  const lowest = (list) => list.reduce((a, b) => (degree[b] < degree[a] ? b : a));
  if (degree[corner] > 1) add(lowest(adjacent[corner]));
  while (degree[corner] === 1 || degree[row[row.length - 1]] > degree[corner]) {
    const choices = adjacent[row[row.length - 1]].filter((v) => !used.has(v) && (degree[corner] === 1 || degree[v] < 4));
    if (!choices.length) break;
    add(lowest(choices));
  }
  const grid = [row];
  while (grid.length < n / row.length) {
    grid.push(
      grid[grid.length - 1].map((x) => {
        const y = adjacent[x].find((v) => !used.has(v));
        used.add(y);
        return y;
      }),
    );
  }
  return grid;
}

module.exports = { constructGridLayout };
