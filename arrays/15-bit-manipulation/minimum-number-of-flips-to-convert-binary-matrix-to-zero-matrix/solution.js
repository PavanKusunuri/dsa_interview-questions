function minFlips(mat) {
  const rows = mat.length;
  const cols = mat[0].length;
  let start = 0;
  const moves = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      start |= mat[r][c] << (r * cols + c);
      let mask = 0;
      for (const [i, j] of [[r, c], [r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (i >= 0 && i < rows && j >= 0 && j < cols) mask |= 1 << (i * cols + j);
      }
      moves.push(mask);
    }
  }
  const queue = [[start, 0]];
  const seen = new Set([start]);
  for (const [state, steps] of queue) {
    if (!state) return steps;
    for (const mask of moves) {
      if (!seen.has(state ^ mask)) {
        seen.add(state ^ mask);
        queue.push([state ^ mask, steps + 1]);
      }
    }
  }
  return -1;
}

module.exports = { minFlips };
