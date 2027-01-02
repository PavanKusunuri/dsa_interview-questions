function hasPath(maze, start, destination) {
  const n = maze[0].length;
  const seen = new Set([start[0] * n + start[1]]);
  const stack = [start];
  while (stack.length) {
    const [r, c] = stack.pop();
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let a = r;
      let b = c;
      while (maze[a + dr]?.[b + dc] === 0) {
        a += dr;
        b += dc;
      }
      if (seen.has(a * n + b)) continue;
      seen.add(a * n + b);
      stack.push([a, b]);
    }
  }
  return seen.has(destination[0] * n + destination[1]);
}

module.exports = { hasPath };
