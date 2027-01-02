function pathsWithMaxScore(board) {
  const n = board.length;
  const MOD = 1000000007;
  const score = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(-1));
  const ways = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  for (let r = n - 1; r >= 0; r--) {
    for (let c = n - 1; c >= 0; c--) {
      const ch = board[r][c];
      if (ch === 'X') continue;
      if (ch === 'S') {
        score[r][c] = 0;
        ways[r][c] = 1;
        continue;
      }
      const options = [[r + 1, c], [r, c + 1], [r + 1, c + 1]];
      const top = Math.max(...options.map(([i, j]) => score[i][j]));
      if (top < 0) continue;
      const count = options.reduce((sum, [i, j]) => (score[i][j] === top ? (sum + ways[i][j]) % MOD : sum), 0);
      score[r][c] = top + (ch === 'E' ? 0 : Number(ch));
      ways[r][c] = count;
    }
  }
  return ways[0][0] ? [score[0][0], ways[0][0]] : [0, 0];
}

module.exports = { pathsWithMaxScore };
