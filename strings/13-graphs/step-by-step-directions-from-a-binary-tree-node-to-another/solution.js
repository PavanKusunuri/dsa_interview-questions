class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// A tree from LeetCode's level-order list, used by the tests
function build(values) {
  const nodes = values.map((v) => (v === null ? null : new TreeNode(v)));
  let next = 1;
  for (const node of nodes) {
    if (!node) continue;
    node.left = nodes[next++] ?? null;
    node.right = nodes[next++] ?? null;
  }
  return nodes[0] ?? null;
}

function getDirections(root, startValue, destValue) {
  // LeetCode passes the root node; the tests here pass its level-order values
  if (Array.isArray(root)) root = build(root);
  const cameFrom = new Map([[root, null]]);
  const found = new Map();
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    found.set(node.val, node);
    for (const [move, child] of [['L', node.left], ['R', node.right]]) {
      if (!child) continue;
      cameFrom.set(child, [node, move]);
      stack.push(child);
    }
  }
  const movesTo = (node) => {
    const moves = [];
    while (cameFrom.get(node)) {
      const [parent, move] = cameFrom.get(node);
      moves.push(move);
      node = parent;
    }
    return moves.reverse();
  };
  const a = movesTo(found.get(startValue));
  const b = movesTo(found.get(destValue));
  let common = 0;
  while (common < Math.min(a.length, b.length) && a[common] === b[common]) common++;
  return 'U'.repeat(a.length - common) + b.slice(common).join('');
}

module.exports = { getDirections };
