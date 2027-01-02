function updateMatrix(mat) {
  const distance = mat.map((row) => row.map((v) => (v === 0 ? 0 : -1)));
  const queue = [];
  mat.forEach((row, r) => row.forEach((v, c) => v === 0 && queue.push([r, c])));
  for (let head = 0; head < queue.length; head++) {
    const [r, c] = queue[head];
    for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (distance[i]?.[j] === -1) {
        distance[i][j] = distance[r][c] + 1;
        queue.push([i, j]);
      }
    }
  }
  return distance;
}

module.exports = { updateMatrix };
