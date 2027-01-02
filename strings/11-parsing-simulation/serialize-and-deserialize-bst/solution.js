function serialize(root) {
  if (!root) return '';
  return [String(root.val), serialize(root.left), serialize(root.right)].filter(Boolean).join(' ');
}

function deserialize(data) {
  const values = data ? data.split(' ').map(Number) : [];
  let i = 0;
  const read = (low, high) => {
    if (i === values.length || values[i] <= low || values[i] >= high) return null;
    const node = { val: values[i++], left: null, right: null };
    node.left = read(low, node.val);
    node.right = read(node.val, high);
    return node;
  };
  return read(-Infinity, Infinity);
}

function build(values) {
  if (!values.length) return null;
  const root = { val: values[0], left: null, right: null };
  const queue = [root];
  for (let i = 1, head = 0; i < values.length; head++) {
    for (const side of ['left', 'right']) {
      if (i < values.length && values[i] !== null) {
        queue[head][side] = { val: values[i], left: null, right: null };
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

function roundTripBst(values) {
  return levelOrder(deserialize(serialize(build(values))));
}

module.exports = { roundTripBst, serialize, deserialize };
