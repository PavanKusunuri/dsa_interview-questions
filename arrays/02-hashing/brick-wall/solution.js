function leastBricks(wall) {
  const edges = new Map();
  let most = 0;
  for (const row of wall) {
    let x = 0;
    for (let i = 0; i + 1 < row.length; i++) {
      x += row[i];
      edges.set(x, (edges.get(x) ?? 0) + 1);
      most = Math.max(most, edges.get(x));
    }
  }
  return wall.length - most;
}

module.exports = { leastBricks };
