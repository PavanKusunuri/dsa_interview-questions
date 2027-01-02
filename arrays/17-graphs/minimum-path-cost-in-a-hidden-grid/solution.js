class Heap {
  constructor(compare = (a, b) => a - b) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const a = this.items;
    a.push(value);
    let i = a.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(a[i], a[parent]) >= 0) break;
      [a[i], a[parent]] = [a[parent], a[i]];
      i = parent;
    }
  }

  pop() {
    const a = this.items;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        let best = i;
        for (const child of [2 * i + 1, 2 * i + 2]) {
          if (child < a.length && this.compare(a[child], a[best]) < 0) best = child;
        }
        if (best === i) break;
        [a[i], a[best]] = [a[best], a[i]];
        i = best;
      }
    }
    return top;
  }
}
const STEPS = { U: [-1, 0, 'D'], D: [1, 0, 'U'], L: [0, -1, 'R'], R: [0, 1, 'L'] };

// A stand-in for LeetCode's GridMaster
function costRobot({ grid, start, target }) {
  let [r, c] = start;
  const canMove = (d) => Boolean(grid[r + STEPS[d][0]]?.[c + STEPS[d][1]]);
  return {
    canMove,
    move: (d) => {
      if (!canMove(d)) return -1;
      r += STEPS[d][0];
      c += STEPS[d][1];
      return grid[r][c];
    },
    isTarget: () => r === target[0] && c === target[1],
  };
}

function findShortestPath(master) {
  // LeetCode passes a GridMaster; the tests pass {grid, start, target}
  const robot = master.grid ? costRobot(master) : master;
  const cost = new Map([['0,0', 0]]);
  let goal = robot.isTarget() ? '0,0' : null;
  // depth-first exploration with an explicit stack, as recursion would overflow on large grids
  const moves = Object.entries(STEPS);
  const path = [{ r: 0, c: 0, tried: 0, back: null }];
  while (path.length) {
    const here = path[path.length - 1];
    if (here.tried === moves.length) {
      path.pop();
      if (here.back) robot.move(here.back);
      continue;
    }
    const [d, [dr, dc, back]] = moves[here.tried++];
    const r = here.r + dr;
    const c = here.c + dc;
    const key = `${r},${c}`;
    if (cost.has(key) || !robot.canMove(d)) continue;
    cost.set(key, robot.move(d));
    if (robot.isTarget()) goal = key;
    path.push({ r, c, tried: 0, back });
  }
  if (goal === null) return -1;
  const best = new Map([['0,0', 0]]);
  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([0, 0, 0]);
  while (heap.size) {
    const [total, r, c] = heap.pop();
    if (`${r},${c}` === goal) return total;
    for (const [dr, dc] of Object.values(STEPS)) {
      const key = `${r + dr},${c + dc}`;
      if (!cost.has(key) || total + cost.get(key) >= (best.get(key) ?? Infinity)) continue;
      best.set(key, total + cost.get(key));
      heap.push([best.get(key), r + dr, c + dc]);
    }
  }
  return -1;
}

module.exports = { findShortestPath };
