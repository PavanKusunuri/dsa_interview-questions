function minBishopMoves(source, target) {
  if ((source[0] + source[1]) % 2 !== (target[0] + target[1]) % 2) return -1;
  return Math.abs(source[0] - target[0]) === Math.abs(source[1] - target[1]) ? 1 : 2;
}

module.exports = { minBishopMoves };
