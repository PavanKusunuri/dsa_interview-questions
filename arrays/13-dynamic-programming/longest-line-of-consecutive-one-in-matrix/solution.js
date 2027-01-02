function longestLine(mat) {
  const moves = [[0, -1], [-1, 0], [-1, -1], [-1, 1]];
  const n = mat[0].length;
  let previous = [];
  let best = 0;
  for (const row of mat) {
    const current = [];
    row.forEach((v, c) => {
      current.push(
        moves.map(([dr, dc], d) => {
          if (!v) return 0;
          const from = c + dc;
          if (from < 0 || from >= n) return 1;
          return ((dr ? previous[from] : current[from])?.[d] ?? 0) + 1;
        }),
      );
      best = Math.max(best, ...current[c]);
    });
    previous = current;
  }
  return best;
}

module.exports = { longestLine };
