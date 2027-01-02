function countShips(sea, topRight, bottomLeft) {
  // LeetCode passes a Sea object; the tests pass the list of ship positions
  const hasShips = Array.isArray(sea)
    ? (high, low) => sea.some(([x, y]) => x >= low[0] && x <= high[0] && y >= low[1] && y <= high[1])
    : (high, low) => sea.hasShips(high, low);
  const count = (left, bottom, right, top) => {
    if (left > right || bottom > top || !hasShips([right, top], [left, bottom])) return 0;
    if (left === right && bottom === top) return 1;
    const x = (left + right) >> 1;
    const y = (bottom + top) >> 1;
    return (
      count(left, bottom, x, y) + count(x + 1, bottom, right, y) + count(left, y + 1, x, top) + count(x + 1, y + 1, right, top)
    );
  };
  return count(bottomLeft[0], bottomLeft[1], topRight[0], topRight[1]);
}

module.exports = { countShips };
