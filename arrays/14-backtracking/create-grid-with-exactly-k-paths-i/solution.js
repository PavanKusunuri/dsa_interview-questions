function createGrid(m, n, k) {
  const blocks = {
    1: [['.']],
    2: [['..', '..']],
    3: [['...', '...'], ['..', '..', '..']],
    4: [['....', '....'], ['..', '..', '..', '..'], ['..#', '...', '#..']],
  };
  for (const block of blocks[k]) {
    const rows = block.length;
    const cols = block[0].length;
    if (rows > m || cols > n) continue;
    const grid = Array.from({ length: m }, () => new Array(n).fill('#'));
    block.forEach((line, i) => grid[i].splice(0, cols, ...line));
    for (let i = rows; i < m; i++) grid[i][cols - 1] = '.';
    for (let j = cols; j < n; j++) grid[m - 1][j] = '.';
    return grid.map((row) => row.join(''));
  }
  return [];
}

module.exports = { createGrid };
