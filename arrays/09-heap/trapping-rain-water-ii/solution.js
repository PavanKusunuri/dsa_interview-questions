class Heap {
  constructor(compare = (a, b) => a - b) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const a = this.items;
    a.push(value);
    let i = a.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(a[i], a[parent]) >= 0) break;
      [a[i], a[parent]] = [a[parent], a[i]];
      i = parent;
    }
  }

  pop() {
    const a = this.items;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        let best = i;
        for (const child of [2 * i + 1, 2 * i + 2]) {
          if (child < a.length && this.compare(a[child], a[best]) < 0) best = child;
        }
        if (best === i) break;
        [a[i], a[best]] = [a[best], a[i]];
        i = best;
      }
    }
    return top;
  }
}
function trapRainWater(heightMap) {
  const rows = heightMap.length;
  const cols = heightMap[0].length;
  const heap = new Heap((a, b) => a[0] - b[0]);
  const seen = new Set();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === 0 || c === 0 || r === rows - 1 || c === cols - 1) {
        heap.push([heightMap[r][c], r, c]);
        seen.add(r * cols + c);
      }
    }
  }
  let water = 0;
  while (heap.size) {
    const [level, r, c] = heap.pop();
    for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (i < 0 || i >= rows || j < 0 || j >= cols || seen.has(i * cols + j)) continue;
      seen.add(i * cols + j);
      water += Math.max(0, level - heightMap[i][j]);
      heap.push([Math.max(level, heightMap[i][j]), i, j]);
    }
  }
  return water;
}

module.exports = { trapRainWater };
