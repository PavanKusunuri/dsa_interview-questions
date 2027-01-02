function minimumOperationsToWriteY(grid) {
  const n = grid.length;
  const half = n >> 1;
  const inside = [0, 0, 0];
  const outside = [0, 0, 0];
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      const onY = r <= half ? c === r || c === n - 1 - r : c === half;
      (onY ? inside : outside)[v]++;
    }),
  );
  let kept = 0;
  for (let a = 0; a < 3; a++) {
    for (let b = 0; b < 3; b++) if (a !== b) kept = Math.max(kept, inside[a] + outside[b]);
  }
  return n * n - kept;
}

module.exports = { minimumOperationsToWriteY };
