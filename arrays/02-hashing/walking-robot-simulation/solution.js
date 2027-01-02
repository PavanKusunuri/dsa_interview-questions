function robotSim(commands, obstacles) {
  const blocked = new Set(obstacles.map(([a, b]) => `${a},${b}`));
  let [x, y, dx, dy, best] = [0, 0, 0, 1, 0];
  for (const command of commands) {
    if (command === -2) [dx, dy] = [-dy, dx];
    else if (command === -1) [dx, dy] = [dy, -dx];
    else {
      for (let step = 0; step < command && !blocked.has(`${x + dx},${y + dy}`); step++) {
        x += dx;
        y += dy;
        best = Math.max(best, x * x + y * y);
      }
    }
  }
  return best;
}

module.exports = { robotSim };
