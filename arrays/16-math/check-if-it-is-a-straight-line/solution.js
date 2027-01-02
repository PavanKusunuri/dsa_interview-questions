function checkStraightLine(coordinates) {
  const [[x0, y0], [x1, y1]] = coordinates;
  return coordinates.every(([x, y]) => (x1 - x0) * (y - y0) === (y1 - y0) * (x - x0));
}

module.exports = { checkStraightLine };
