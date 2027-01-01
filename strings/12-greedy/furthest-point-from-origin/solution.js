function furthestDistanceFromOrigin(moves) {
  const count = (c) => moves.split(c).length - 1;
  return Math.abs(count('L') - count('R')) + count('_');
}

module.exports = { furthestDistanceFromOrigin };
