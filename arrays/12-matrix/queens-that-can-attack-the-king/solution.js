function queensAttacktheKing(queens, king) {
  const have = new Set(queens.map(([r, c]) => `${r},${c}`));
  const result = [];
  for (const dr of [-1, 0, 1]) {
    for (const dc of [-1, 0, 1]) {
      if (!dr && !dc) continue;
      let [r, c] = king;
      while (r >= 0 && r < 8 && c >= 0 && c < 8) {
        r += dr;
        c += dc;
        if (have.has(`${r},${c}`)) {
          result.push([r, c]);
          break;
        }
      }
    }
  }
  return result;
}

module.exports = { queensAttacktheKing };
