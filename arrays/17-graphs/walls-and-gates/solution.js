function wallsAndGates(rooms) {
  const EMPTY = 2147483647;
  const queue = [];
  rooms.forEach((row, r) => row.forEach((v, c) => v === 0 && queue.push([r, c])));
  for (const [r, c] of queue) {
    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (rooms[a]?.[b] !== EMPTY) continue;
      rooms[a][b] = rooms[r][c] + 1;
      queue.push([a, b]);
    }
  }
}

module.exports = { wallsAndGates };
