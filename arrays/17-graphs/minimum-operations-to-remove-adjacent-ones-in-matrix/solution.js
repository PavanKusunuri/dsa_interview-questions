function minimumOperations(grid) {
  const n = grid[0].length;
  const partner = new Map();
  const augment = (r, c, visited) => {
    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      const key = a * n + b;
      if (!grid[a]?.[b] || visited.has(key)) continue;
      visited.add(key);
      const other = partner.get(key);
      if (!other || augment(other[0], other[1], visited)) {
        partner.set(key, [r, c]);
        return true;
      }
    }
    return false;
  };
  let matched = 0;
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v && (r + c) % 2 === 0 && augment(r, c, new Set())) matched++;
    }),
  );
  return matched;
}

module.exports = { minimumOperations };
