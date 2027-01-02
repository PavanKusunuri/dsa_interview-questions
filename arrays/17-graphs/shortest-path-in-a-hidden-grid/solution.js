const STEPS = { U: [-1, 0, 'D'], D: [1, 0, 'U'], L: [0, -1, 'R'], R: [0, 1, 'L'] };

// A stand-in for LeetCode's GridMaster
function gridRobot(grid) {
  let r = grid.findIndex((row) => row.includes(-1));
  let c = grid[r].indexOf(-1);
  const canMove = (d) => Boolean(grid[r + STEPS[d][0]]?.[c + STEPS[d][1]]);
  return {
    canMove,
    move: (d) => {
      if (!canMove(d)) return;
      r += STEPS[d][0];
      c += STEPS[d][1];
    },
    isTarget: () => grid[r][c] === 2,
  };
}

function findShortestPath(master) {
  // LeetCode passes a GridMaster; the tests pass the grid (-1 robot, 0 wall, 1 empty, 2 target)
  const robot = Array.isArray(master) ? gridRobot(master) : master;
  const cells = new Map([['0,0', robot.isTarget()]]);
  const explore = (r, c) => {
    for (const [d, [dr, dc, back]] of Object.entries(STEPS)) {
      const key = `${r + dr},${c + dc}`;
      if (cells.has(key) || !robot.canMove(d)) continue;
      robot.move(d);
      cells.set(key, robot.isTarget());
      explore(r + dr, c + dc);
      robot.move(back);
    }
  };
  explore(0, 0);
  const queue = [[0, 0, 0]];
  const seen = new Set(['0,0']);
  for (const [r, c, steps] of queue) {
    if (cells.get(`${r},${c}`)) return steps;
    for (const [dr, dc] of Object.values(STEPS)) {
      const key = `${r + dr},${c + dc}`;
      if (!cells.has(key) || seen.has(key)) continue;
      seen.add(key);
      queue.push([r + dr, c + dc, steps + 1]);
    }
  }
  return -1;
}

module.exports = { findShortestPath };
