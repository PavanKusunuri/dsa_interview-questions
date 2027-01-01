function countWordPaths(grid, word) {
  const used = new Set();
  const dfs = (r, c, i) => {
    const key = `${r},${c}`;
    if (grid[r]?.[c] !== word[i] || used.has(key)) return 0;
    if (i === word.length - 1) return 1;
    used.add(key);
    const total =
      dfs(r + 1, c, i + 1) + dfs(r - 1, c, i + 1) + dfs(r, c + 1, i + 1) + dfs(r, c - 1, i + 1);
    used.delete(key);
    return total;
  };
  let total = 0;
  grid.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) total += dfs(r, c, 0);
  });
  return total;
}

module.exports = { countWordPaths };
