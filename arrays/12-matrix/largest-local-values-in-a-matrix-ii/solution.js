function countLocalMaximums(matrix) {
  const n = matrix.length;
  const m = matrix[0].length;
  const cells = new Map();
  matrix.forEach((row, r) =>
    row.forEach((x, c) => {
      if (!x) return;
      if (!cells.has(x)) cells.set(x, []);
      cells.get(x).push([r, c]);
    }),
  );
  let total = 0;
  for (const [x, where] of cells) {
    const prefix = [new Array(m + 1).fill(0)];
    for (const row of matrix) {
      const next = [0];
      let run = 0;
      row.forEach((v, c) => {
        run += v > x ? 1 : 0;
        next.push(prefix[prefix.length - 1][c + 1] + run);
      });
      prefix.push(next);
    }
    for (const [r, c] of where) {
      const top = Math.max(0, r - x);
      const bottom = Math.min(n, r + x + 1);
      const left = Math.max(0, c - x);
      const right = Math.min(m, c + x + 1);
      let bigger = prefix[bottom][right] - prefix[top][right] - prefix[bottom][left] + prefix[top][left];
      for (const a of [r - x, r + x]) {
        for (const b of [c - x, c + x]) if (a >= 0 && a < n && b >= 0 && b < m && matrix[a][b] > x) bigger--;
      }
      if (!bigger) total++;
    }
  }
  return total;
}

module.exports = { countLocalMaximums };
