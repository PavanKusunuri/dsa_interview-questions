function separateSquares(squares) {
  const xs = [...new Set(squares.flatMap(([x, , side]) => [x, x + side]))].sort((a, b) => a - b);
  const index = new Map(xs.map((x, i) => [x, i]));
  const leaves = xs.length - 1;
  const count = new Array(4 * leaves).fill(0);
  const covered = new Array(4 * leaves).fill(0);
  const update = (node, low, high, left, right, change) => {
    if (right <= low || high <= left) return;
    if (left <= low && high <= right) count[node] += change;
    else {
      const mid = (low + high) >> 1;
      update(2 * node, low, mid, left, right, change);
      update(2 * node + 1, mid, high, left, right, change);
    }
    if (count[node]) covered[node] = xs[high] - xs[low];
    else if (high - low === 1) covered[node] = 0;
    else covered[node] = covered[2 * node] + covered[2 * node + 1];
  };
  const events = [];
  for (const [x, y, side] of squares) {
    events.push([y, 1, index.get(x), index.get(x + side)]);
    events.push([y + side, -1, index.get(x), index.get(x + side)]);
  }
  events.sort((a, b) => a[0] - b[0]);
  const strips = [];
  let previous = events[0][0];
  let total = 0;
  for (const [y, change, left, right] of events) {
    if (y > previous && covered[1]) {
      strips.push([previous, y, covered[1]]);
      total += covered[1] * (y - previous);
    }
    previous = y;
    update(1, 0, leaves, left, right, change);
  }
  let area = 0;
  for (const [low, high, width] of strips) {
    const grown = area + width * (high - low);
    if (2 * grown >= total) return low + (total - 2 * area) / (2 * width);
    area = grown;
  }
}

module.exports = { separateSquares };
