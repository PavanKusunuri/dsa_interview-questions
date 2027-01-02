function processQueries(c, connections, queries) {
  const parent = Array.from({ length: c + 1 }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [u, v] of connections) parent[find(u)] = find(v);
  const members = new Map();
  for (let x = 1; x <= c; x++) {
    const root = find(x);
    if (!members.has(root)) members.set(root, []);
    members.get(root).push(x);
  }
  const offline = new Set();
  const pointer = new Array(c + 1).fill(0);
  const result = [];
  for (const [kind, x] of queries) {
    if (kind === 2) offline.add(x);
    else if (!offline.has(x)) result.push(x);
    else {
      const root = find(x);
      const grid = members.get(root);
      while (pointer[root] < grid.length && offline.has(grid[pointer[root]])) pointer[root]++;
      result.push(grid[pointer[root]] ?? -1);
    }
  }
  return result;
}

module.exports = { processQueries };
