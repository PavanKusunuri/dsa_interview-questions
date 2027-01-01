function judgeCircle(moves) {
  const count = (c) => moves.split(c).length - 1;
  return count('U') === count('D') && count('L') === count('R');
}

module.exports = { judgeCircle };
