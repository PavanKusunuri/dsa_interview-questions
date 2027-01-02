class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function serialize(root) {
  if (!root) return '#';
  return `${root.val},${serialize(root.left)},${serialize(root.right)}`;
}

function deserialize(data) {
  const tokens = data.split(',');
  let i = 0;
  const read = () => {
    const token = tokens[i++];
    if (token === '#') return null;
    const node = new TreeNode(Number(token));
    node.left = read();
    node.right = read();
    return node;
  };
  return read();
}

function build(values) {
  if (!values.length) return null;
  const root = new TreeNode(values[0]);
  const queue = [root];
  for (let i = 1, head = 0; i < values.length; head++) {
    for (const side of ['left', 'right']) {
      if (i < values.length && values[i] !== null) {
        queue[head][side] = new TreeNode(values[i]);
        queue.push(queue[head][side]);
      }
      i++;
    }
  }
  return root;
}

function levelOrder(root) {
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

function roundTrip(values) {
  return levelOrder(deserialize(serialize(build(values))));
}

module.exports = { roundTrip, serialize, deserialize };
