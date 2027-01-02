function numberOfCleanRooms(room) {
  const n = room[0].length;
  const moves = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  let [r, c, d] = [0, 0, 0];
  const seen = new Set();
  const cleaned = new Set();
  while (!seen.has((r * n + c) * 4 + d)) {
    seen.add((r * n + c) * 4 + d);
    cleaned.add(r * n + c);
    const a = r + moves[d][0];
    const b = c + moves[d][1];
    if (room[a]?.[b] === 0) [r, c] = [a, b];
    else d = (d + 1) % 4;
  }
  return cleaned.size;
}

module.exports = { numberOfCleanRooms };
