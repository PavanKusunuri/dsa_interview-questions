function findShortestWay(maze, ball, hole) {
  const rows = maze.length;
  const cols = maze[0].length;
  const moves = [['d', 1, 0], ['l', 0, -1], ['r', 0, 1], ['u', -1, 0]];
  const queue = [[0, '', ball[0], ball[1]]];
  const done = new Set();
  const atHole = (r, c) => r === hole[0] && c === hole[1];
  while (queue.length) {
    let best = 0;
    for (let i = 1; i < queue.length; i++) {
      if (queue[i][0] < queue[best][0] || (queue[i][0] === queue[best][0] && queue[i][1] < queue[best][1])) best = i;
    }
    const [distance, path, r, c] = queue[best];
    queue[best] = queue[queue.length - 1];
    queue.pop();
    if (atHole(r, c)) return path;
    const key = r * cols + c;
    if (done.has(key)) continue;
    done.add(key);
    for (const [letter, dr, dc] of moves) {
      let x = r;
      let y = c;
      let steps = 0;
      while (!atHole(x, y) && x + dr >= 0 && x + dr < rows && y + dc >= 0 && y + dc < cols && !maze[x + dr][y + dc]) {
        x += dr;
        y += dc;
        steps++;
      }
      if (steps && !done.has(x * cols + y)) queue.push([distance + steps, path + letter, x, y]);
    }
  }
  return 'impossible';
}

module.exports = { findShortestWay };
