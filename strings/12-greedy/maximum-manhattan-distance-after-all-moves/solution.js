function maxDistance(moves) {
  const count = { U: 0, D: 0, L: 0, R: 0, _: 0 };
  for (const c of moves) count[c]++;
  return Math.abs(count.R - count.L) + Math.abs(count.U - count.D) + count._;
}

module.exports = { maxDistance };
