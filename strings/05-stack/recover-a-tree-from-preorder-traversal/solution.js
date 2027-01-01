function recoverFromPreorder(traversal) {
  const stack = [];
  for (const [, dashes, value] of traversal.matchAll(/(-*)(\d+)/g)) {
    stack.length = dashes.length;
    const node = { val: Number(value), left: null, right: null };
    const parent = stack[stack.length - 1];
    if (parent) {
      if (parent.left) parent.right = node;
      else parent.left = node;
    }
    stack.push(node);
  }
  const result = [];
  const queue = [stack[0]];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    result.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (result[result.length - 1] === null) result.pop();
  return result;
}

module.exports = { recoverFromPreorder };
