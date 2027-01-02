function matrixRankTransform(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const cells = new Map();
  matrix.forEach((row, r) =>
    row.forEach((v, c) => {
      if (!cells.has(v)) cells.set(v, []);
      cells.get(v).push([r, c]);
    })
  );
  const rank = new Array(rows + cols).fill(0); // highest rank used in each row and column
  const result = matrix.map((row) => new Array(cols).fill(0));
  for (const value of [...cells.keys()].sort((a, b) => a - b)) {
    const parent = new Map();
    const find = (x) => {
      if (!parent.has(x)) parent.set(x, x);
      while (parent.get(x) !== x) {
        parent.set(x, parent.get(parent.get(x)));
        x = parent.get(x);
      }
      return x;
    };
    for (const [r, c] of cells.get(value)) parent.set(find(r), find(rows + c));
    const top = new Map();
    for (const line of [...parent.keys()]) {
      const root = find(line);
      top.set(root, Math.max(top.get(root) ?? 0, rank[line]));
    }
    for (const [r, c] of cells.get(value)) {
      result[r][c] = rank[r] = rank[rows + c] = top.get(find(r)) + 1;
    }
  }
  return result;
}

module.exports = { matrixRankTransform };
