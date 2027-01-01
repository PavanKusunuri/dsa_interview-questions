function countCells(grid, pattern) {
  const rows = grid.length;
  const cols = grid[0].length;
  const k = pattern.length;
  const fail = new Array(k).fill(0);
  for (let i = 1, j = 0; i < k; i++) {
    while (j && pattern[i] !== pattern[j]) j = fail[j - 1];
    if (pattern[i] === pattern[j]) j++;
    fail[i] = j;
  }
  const covered = (text) => {
    const diff = new Int32Array(text.length + 1);
    for (let i = 0, j = 0; i < text.length; i++) {
      while (j && text[i] !== pattern[j]) j = fail[j - 1];
      if (text[i] === pattern[j]) j++;
      if (j === k) {
        diff[i - k + 1]++;
        diff[i + 1]--;
        j = fail[j - 1];
      }
    }
    let depth = 0;
    return Array.from({ length: text.length }, (_, i) => (depth += diff[i]) > 0);
  };
  const across = covered(grid.map((row) => row.join('')).join(''));
  const down = covered(Array.from({ length: cols }, (_, c) => grid.map((row) => row[c]).join('')).join(''));
  let total = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) if (across[r * cols + c] && down[c * rows + r]) total++;
  }
  return total;
}

module.exports = { countCells };
