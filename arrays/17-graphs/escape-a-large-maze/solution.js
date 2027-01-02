function isEscapePossible(blocked, source, target) {
  const key = (r, c) => r * 1000000 + c;
  const walls = new Set(blocked.map(([r, c]) => key(r, c)));
  const limit = (walls.size * (walls.size - 1)) / 2;
  const openFrom = (start, goal) => {
    const seen = new Set([key(...start)]);
    const stack = [start];
    const wanted = key(...goal);
    while (stack.length && seen.size <= limit) {
      const [r, c] = stack.pop();
      for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (i < 0 || i >= 1000000 || j < 0 || j >= 1000000) continue;
        const id = key(i, j);
        if (id === wanted) return true;
        if (!walls.has(id) && !seen.has(id)) {
          seen.add(id);
          stack.push([i, j]);
        }
      }
    }
    return seen.size > limit;
  };
  return openFrom(source, target) && openFrom(target, source);
}

module.exports = { isEscapePossible };
