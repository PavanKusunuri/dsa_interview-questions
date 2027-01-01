function isPathCrossing(path) {
  let x = 0;
  let y = 0;
  const seen = new Set(['0,0']);
  const moves = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] };
  for (const c of path) {
    x += moves[c][0];
    y += moves[c][1];
    const key = `${x},${y}`;
    if (seen.has(key)) return true;
    seen.add(key);
  }
  return false;
}

module.exports = { isPathCrossing };
