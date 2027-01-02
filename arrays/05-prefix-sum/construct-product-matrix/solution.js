function constructProductMatrix(grid) {
  const cols = grid[0].length;
  const size = grid.length * cols;
  const result = grid.map((row) => row.map(() => 1));
  let running = 1;
  for (let i = 0; i < size; i++) {
    const r = Math.floor(i / cols);
    result[r][i % cols] = running;
    running = (running * (grid[r][i % cols] % 12345)) % 12345;
  }
  running = 1;
  for (let i = size - 1; i >= 0; i--) {
    const r = Math.floor(i / cols);
    result[r][i % cols] = (result[r][i % cols] * running) % 12345;
    running = (running * (grid[r][i % cols] % 12345)) % 12345;
  }
  return result;
}

module.exports = { constructProductMatrix };
