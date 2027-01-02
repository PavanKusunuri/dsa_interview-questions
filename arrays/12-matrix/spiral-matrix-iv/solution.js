function spiralMatrix(m, n, head) {
  // LeetCode passes a linked list; the tests here pass a plain array
  let values = head;
  if (!Array.isArray(head)) {
    values = [];
    for (let node = head; node; node = node.next) values.push(node.val);
  }
  const grid = Array.from({ length: m }, () => new Array(n).fill(-1));
  let [r, c, dr, dc] = [0, 0, 0, 1];
  for (const value of values) {
    grid[r][c] = value;
    if (grid[r + dr]?.[c + dc] !== -1) [dr, dc] = [dc, -dr];
    r += dr;
    c += dc;
  }
  return grid;
}

module.exports = { spiralMatrix };
