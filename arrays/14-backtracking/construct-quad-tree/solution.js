class Node {
  constructor(val, isLeaf, children = null) {
    this.val = val;
    this.isLeaf = isLeaf;
    this.children = children;
  }
}

function build(grid, r, c, size) {
  let uniform = true;
  for (let i = r; i < r + size && uniform; i++) {
    for (let j = c; j < c + size; j++) if (grid[i][j] !== grid[r][c]) uniform = false;
  }
  if (uniform) return new Node(grid[r][c], 1);
  const half = size / 2;
  const corners = [[r, c], [r, c + half], [r + half, c], [r + half, c + half]];
  return new Node(1, 0, corners.map(([i, j]) => build(grid, i, j, half)));
}

// LeetCode's level-order [isLeaf, val] form, used by the tests
function serialize(root) {
  const result = [];
  const queue = [root];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    if (node === null) {
      result.push(null);
      continue;
    }
    result.push([node.isLeaf, node.val]);
    queue.push(...(node.children ?? [null, null, null, null]));
  }
  while (result.length && result[result.length - 1] === null) result.pop();
  return result;
}

function construct(grid) {
  return serialize(build(grid, 0, 0, grid.length));
}

module.exports = { construct };
