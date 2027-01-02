function minQueenMoves(source, target) {
  const dr = Math.abs(source[0] - target[0]);
  const dc = Math.abs(source[1] - target[1]);
  if (!dr && !dc) return 0;
  return !dr || !dc || dr === dc ? 1 : 2;
}

module.exports = { minQueenMoves };
