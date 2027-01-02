function minimumOperations(grid) {
  const n = grid[0].length;
  const partner = new Map();
  const STEPS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  // depth-first search for an augmenting path, with an explicit stack so nothing overflows
  const augment = (start) => {
    const visited = new Set();
    const path = [[start, 0]]; // [cell, directions tried]
    const taken = [];
    while (path.length) {
      const top = path[path.length - 1];
      if (top[1] === STEPS.length) {
        path.pop();
        taken.pop();
        continue;
      }
      const [dr, dc] = STEPS[top[1]++];
      const r = Math.floor(top[0] / n) + dr;
      const c = (top[0] % n) + dc;
      const other = r * n + c;
      if (!grid[r]?.[c] || visited.has(other)) continue;
      visited.add(other);
      taken.push(other);
      if (!partner.has(other)) {
        path.forEach(([cell], i) => partner.set(taken[i], cell));
        return true;
      }
      path.push([partner.get(other), 0]);
    }
    return false;
  };
  let matched = 0;
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v && (r + c) % 2 === 0 && augment(r * n + c)) matched++;
    }),
  );
  return matched;
}

module.exports = { minimumOperations };
