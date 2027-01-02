function maximumValueSum(board) {
  const three = (values) => {
    const top = [];
    values.forEach((v, c) => {
      let at = top.length;
      while (at && top[at - 1][0] < v) at--;
      if (at < 3) {
        top.splice(at, 0, [v, c]);
        if (top.length > 3) top.pop();
      }
    });
    return top;
  };
  const tops = (rows) => {
    let best = new Array(board[0].length).fill(-Infinity);
    return rows.map((row) => {
      best = best.map((v, c) => Math.max(v, row[c]));
      return three(best);
    });
  };
  const above = tops(board);
  const below = tops([...board].reverse()).reverse();
  let answer = -Infinity;
  for (let r = 1; r + 1 < board.length; r++) {
    for (const [b, j] of three(board[r])) {
      for (const [a, i] of above[r - 1]) {
        if (i === j) continue;
        for (const [c, k] of below[r + 1]) if (k !== i && k !== j) answer = Math.max(answer, a + b + c);
      }
    }
  }
  return answer;
}

module.exports = { maximumValueSum };
