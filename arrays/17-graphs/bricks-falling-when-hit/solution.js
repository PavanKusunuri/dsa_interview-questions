class DSU {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
    this.count = n;
  }

  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }
    return x;
  }

  union(a, b) {
    a = this.find(a);
    b = this.find(b);
    if (a === b) return false;
    if (this.size[a] < this.size[b]) [a, b] = [b, a];
    this.parent[b] = a;
    this.size[a] += this.size[b];
    this.count--;
    return true;
  }
}
function hitBricks(grid, hits) {
  const rows = grid.length;
  const cols = grid[0].length;
  const board = grid.map((row) => [...row]);
  for (const [r, c] of hits) board[r][c] = 0;
  const roof = rows * cols;
  const dsu = new DSU(roof + 1);
  const size = new Array(roof + 1).fill(1);
  size[roof] = 0;
  const join = (a, b) => {
    const x = dsu.find(a);
    const y = dsu.find(b);
    if (x === y) return;
    const total = size[x] + size[y];
    dsu.union(x, y);
    size[dsu.find(x)] = total;
  };
  const attach = (r, c) => {
    if (r === 0) join(c, roof);
    for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (board[i]?.[j]) join(r * cols + c, i * cols + j);
    }
  };
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (board[r][c]) attach(r, c);
  const result = new Array(hits.length).fill(0);
  for (let k = hits.length - 1; k >= 0; k--) {
    const [r, c] = hits[k];
    if (!grid[r][c]) continue;
    const before = size[dsu.find(roof)];
    board[r][c] = 1;
    attach(r, c);
    result[k] = Math.max(0, size[dsu.find(roof)] - before - 1);
  }
  return result;
}

module.exports = { hitBricks };
