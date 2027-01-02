function maximumValueSum(board) {
  const topThree = (values) => values.map((v, c) => [v, c]).sort((a, b) => b[0] - a[0]).slice(0, 3);
  const tops = (rows) => {
    // the best three columns, using each column's largest value so far
    const best = new Array(board[0].length).fill(-Infinity);
    return rows.map((row) => {
      row.forEach((v, c) => (best[c] = Math.max(best[c], v)));
      return topThree(best);
    });
  };
  const above = tops(board);
  const below = tops([...board].reverse()).reverse();
  let best = -Infinity;
  for (let r = 1; r + 1 < board.length; r++) {
    const middle = topThree(board[r]);
    for (const [a, i] of above[r - 1]) {
      for (const [b, j] of middle) {
        for (const [c, k] of below[r + 1]) if (i !== j && j !== k && i !== k) best = Math.max(best, a + b + c);
      }
    }
  }
  return best;
}

module.exports = { maximumValueSum };
