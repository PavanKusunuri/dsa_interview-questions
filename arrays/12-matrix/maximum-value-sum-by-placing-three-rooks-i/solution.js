function maximumValueSum(board) {
  const tops = (rows) => {
    let top = [];
    return rows.map((row) => {
      row.forEach((v, c) => {
        const old = top.findIndex((p) => p[1] === c);
        if (old >= 0) {
          if (v <= top[old][0]) return;
          top = top.filter((_, i) => i !== old);
        } else if (top.length === 3 && v <= top[2][0]) return;
        top = [...top, [v, c]].sort((a, b) => b[0] - a[0]).slice(0, 3);
      });
      return top;
    });
  };
  const above = tops(board);
  const below = tops([...board].reverse()).reverse();
  let best = -Infinity;
  for (let r = 1; r + 1 < board.length; r++) {
    const middle = board[r].map((v, c) => [v, c]).sort((a, b) => b[0] - a[0]).slice(0, 3);
    for (const [a, i] of above[r - 1]) {
      for (const [b, j] of middle) {
        for (const [c, k] of below[r + 1]) if (i !== j && j !== k && i !== k) best = Math.max(best, a + b + c);
      }
    }
  }
  return best;
}

module.exports = { maximumValueSum };
