function solveNQueens(n) {
  const result = [];
  const cols = [];
  const used = new Set();
  const down = new Set();
  const up = new Set();
  const place = (r) => {
    if (r === n) {
      result.push(cols.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));
      return;
    }
    for (let c = 0; c < n; c++) {
      if (used.has(c) || down.has(r - c) || up.has(r + c)) continue;
      used.add(c);
      down.add(r - c);
      up.add(r + c);
      cols.push(c);
      place(r + 1);
      used.delete(c);
      down.delete(r - c);
      up.delete(r + c);
      cols.pop();
    }
  };
  place(0);
  return result;
}

module.exports = { solveNQueens };
