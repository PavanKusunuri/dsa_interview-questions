function separateSquares(squares) {
  const events = [];
  let total = 0;
  for (const [, y, side] of squares) {
    events.push([y, side], [y + side, -side]);
    total += side * side;
  }
  events.sort((a, b) => a[0] - b[0]);
  const half = total / 2;
  let area = 0;
  let width = 0;
  let previous = events[0][0];
  for (const [y, change] of events) {
    const grown = area + width * (y - previous);
    if (grown >= half && width) return previous + (half - area) / width;
    area = grown;
    previous = y;
    width += change;
  }
  return previous;
}

module.exports = { separateSquares };
