function cutOffTree(forest) {
  const rows = forest.length;
  const cols = forest[0].length;
  const walk = (start, goal) => {
    let frontier = [start];
    const seen = new Set(frontier);
    for (let steps = 0; frontier.length; steps++) {
      const following = [];
      for (const key of frontier) {
        if (key === goal) return steps;
        const r = Math.floor(key / cols);
        const c = key % cols;
        for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
          if (i < 0 || i >= rows || j < 0 || j >= cols || !forest[i][j] || seen.has(i * cols + j)) continue;
          seen.add(i * cols + j);
          following.push(i * cols + j);
        }
      }
      frontier = following;
    }
    return -1;
  };
  const trees = [];
  forest.forEach((row, r) => row.forEach((h, c) => h > 1 && trees.push([h, r * cols + c])));
  trees.sort((a, b) => a[0] - b[0]);
  let at = 0;
  let total = 0;
  for (const [, key] of trees) {
    const steps = walk(at, key);
    if (steps < 0) return -1;
    total += steps;
    at = key;
  }
  return total;
}

module.exports = { cutOffTree };
