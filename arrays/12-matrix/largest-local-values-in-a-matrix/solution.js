function largestLocal(grid) {
  const size = grid.length - 2;
  return Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) =>
      Math.max(...grid.slice(r, r + 3).flatMap((row) => row.slice(c, c + 3)))
    )
  );
}

module.exports = { largestLocal };
