class Node {
  constructor(val, isLeaf, topLeft = null, topRight = null, bottomLeft = null, bottomRight = null) {
    this.val = val;
    this.isLeaf = isLeaf;
    this.topLeft = topLeft;
    this.topRight = topRight;
    this.bottomLeft = bottomLeft;
    this.bottomRight = bottomRight;
  }
}

function construct(grid) {
  const build = (r, c, size) => {
    if (size === 1) return new Node(grid[r][c], true);
    const half = size / 2;
    const parts = [
      build(r, c, half), build(r, c + half, half),
      build(r + half, c, half), build(r + half, c + half, half),
    ];
    if (parts.every((p) => p.isLeaf && p.val === parts[0].val)) return new Node(parts[0].val, true);
    return new Node(true, false, ...parts);
  };
  return build(0, 0, grid.length);
}

module.exports = { construct };
