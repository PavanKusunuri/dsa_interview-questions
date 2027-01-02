function minimumArea(grid) {
  let top = Infinity;
  let bottom = 0;
  let left = Infinity;
  let right = 0;
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (!v) return;
      top = Math.min(top, r);
      bottom = Math.max(bottom, r);
      left = Math.min(left, c);
      right = Math.max(right, c);
    }),
  );
  return (bottom - top + 1) * (right - left + 1);
}

module.exports = { minimumArea };
