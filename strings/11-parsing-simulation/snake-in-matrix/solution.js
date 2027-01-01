function finalPositionOfSnake(n, commands) {
  const step = { UP: -n, DOWN: n, LEFT: -1, RIGHT: 1 };
  return commands.reduce((position, c) => position + step[c], 0);
}

module.exports = { finalPositionOfSnake };
