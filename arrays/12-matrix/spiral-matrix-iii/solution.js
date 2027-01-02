function spiralMatrixIII(rows, cols, rStart, cStart) {
  const result = [[rStart, cStart]];
  let [r, c, dr, dc, side] = [rStart, cStart, 0, 1, 0];
  while (result.length < rows * cols) {
    if (dr === 0) side++;
    for (let i = 0; i < side; i++) {
      r += dr;
      c += dc;
      if (r >= 0 && r < rows && c >= 0 && c < cols) result.push([r, c]);
    }
    [dr, dc] = [dc || 0, -dr || 0];
  }
  return result;
}

module.exports = { spiralMatrixIII };
