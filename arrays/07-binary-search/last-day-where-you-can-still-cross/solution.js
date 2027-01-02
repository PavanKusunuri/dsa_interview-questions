function latestDayToCross(row, col, cells) {
  const canCross = (day) => {
    const blocked = new Uint8Array(row * col);
    for (let i = 0; i < day; i++) blocked[(cells[i][0] - 1) * col + cells[i][1] - 1] = 1;
    const stack = [];
    for (let c = 0; c < col; c++) {
      if (!blocked[c]) {
        blocked[c] = 1;
        stack.push(c);
      }
    }
    while (stack.length) {
      const cell = stack.pop();
      const r = Math.floor(cell / col);
      const c = cell % col;
      if (r === row - 1) return true;
      for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (i >= 0 && i < row && j >= 0 && j < col && !blocked[i * col + j]) {
          blocked[i * col + j] = 1;
          stack.push(i * col + j);
        }
      }
    }
    return false;
  };
  let low = 0;
  let high = cells.length;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (canCross(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { latestDayToCross };
