function maxRectangleArea(xCoord, yCoord) {
  const heights = [...new Set(yCoord)].sort((a, b) => a - b);
  const index = new Map(heights.map((y, i) => [y, i]));
  const size = heights.length;
  const tree = new Array(2 * size).fill(-1);
  const update = (i, value) => {
    for (i += size; i > 0; i >>= 1) tree[i] = Math.max(tree[i], value);
  };
  const query = (low, high) => {
    let best = -1;
    for (low += size, high += size + 1; low < high; low >>= 1, high >>= 1) {
      if (low & 1) best = Math.max(best, tree[low++]);
      if (high & 1) best = Math.max(best, tree[--high]);
    }
    return best;
  };
  const points = xCoord.map((x, i) => [x, yCoord[i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const pairs = new Map();
  let answer = -1;
  for (let i = 0, j = 0; i < points.length; i = j) {
    const x = points[i][0];
    const column = [];
    for (; j < points.length && points[j][0] === x; j++) column.push(index.get(points[j][1]));
    for (let p = 1; p < column.length; p++) {
      const a = column[p - 1];
      const b = column[p];
      if (!pairs.has(a)) continue;
      const [left, top] = pairs.get(a);
      if (top === b && query(a, b) === left) answer = Math.max(answer, (x - left) * (heights[b] - heights[a]));
    }
    for (let p = 1; p < column.length; p++) pairs.set(column[p - 1], [x, column[p]]);
    for (const h of column) update(h, x);
  }
  return answer;
}

module.exports = { maxRectangleArea };
