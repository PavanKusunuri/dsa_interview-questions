function canMouseWin(grid, catJump, mouseJump) {
  const rows = grid.length;
  const cols = grid[0].length;
  const size = rows * cols;
  const at = {};
  grid.forEach((row, r) => [...row].forEach((ch, c) => (at[ch] = r * cols + c)));
  const food = at.F;
  const wall = (cell) => grid[Math.floor(cell / cols)][cell % cols] === '#';
  const reach = (cell, jump) => {
    const r = Math.floor(cell / cols);
    const c = cell % cols;
    const result = [cell];
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      for (let k = 1; k <= jump; k++) {
        const i = r + dr * k;
        const j = c + dc * k;
        if (i < 0 || i >= rows || j < 0 || j >= cols || grid[i][j] === '#') break;
        result.push(i * cols + j);
      }
    }
    return result;
  };
  const cells = [...Array(size).keys()].filter((x) => !wall(x));
  const moves = [mouseJump, catJump].map((jump) => {
    const table = [];
    for (const x of cells) table[x] = reach(x, jump);
    return table;
  });
  const winner = new Int8Array(size * size * 2).fill(-1);
  const degree = new Int32Array(size * size * 2);
  const queue = [];
  for (const m of cells) {
    for (const c of cells) {
      for (const turn of [0, 1]) {
        const state = (m * size + c) * 2 + turn;
        degree[state] = moves[turn][turn ? c : m].length;
        if (m === c || c === food) winner[state] = 1;
        else if (m === food) winner[state] = 0;
        if (winner[state] >= 0) queue.push(state);
      }
    }
  }
  for (const state of queue) {
    const m = Math.floor(state / 2 / size);
    const c = Math.floor(state / 2) % size;
    const result = winner[state];
    const mover = (state % 2) ^ 1; // who moved to get here: 0 mouse, 1 cat
    for (const x of moves[mover][mover ? c : m]) {
      const before = mover ? (m * size + x) * 2 + 1 : (x * size + c) * 2;
      if (winner[before] >= 0) continue;
      degree[before]--;
      if (result === mover || !degree[before]) {
        winner[before] = result;
        queue.push(before);
      }
    }
  }
  return winner[(at.M * size + at.C) * 2] === 0;
}

module.exports = { canMouseWin };
