function str2tree(s) {
  const stack = [];
  let root = null;
  for (const token of s.match(/-?\d+|\)/g) ?? []) {
    if (token === ')') {
      stack.pop();
      continue;
    }
    const node = { val: Number(token), left: null, right: null };
    const parent = stack[stack.length - 1];
    if (!parent) root = node;
    else if (!parent.left) parent.left = node;
    else parent.right = node;
    stack.push(node);
  }
  const result = [];
  const queue = [root];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    result.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (result.length && result[result.length - 1] === null) result.pop();
  return result;
}

module.exports = { str2tree };
