class Node {
  constructor(val, children = []) {
    this.val = val;
    this.children = children;
  }
}

function serialize(root) {
  const out = [];
  const write = (node) => {
    const children = node.children ?? [];
    out.push(node.val, children.length);
    for (const child of children) write(child);
  };
  if (root) write(root);
  return out.join(' ');
}

function deserialize(data) {
  if (!data) return null;
  const tokens = data.split(' ').map(Number);
  let at = 0;
  const read = () => {
    const value = tokens[at++];
    const count = tokens[at++];
    return new Node(value, Array.from({ length: count }, read));
  };
  return read();
}

// The shape LeetCode expects
class Codec {
  serialize(root) {
    return serialize(root);
  }

  deserialize(data) {
    return deserialize(data);
  }
}

// Used by the tests, which write a node as [value, [children]]
function roundTrip(root) {
  const build = ([value, children]) => new Node(value, children.map(build));
  const flatten = (node) => [node.val, node.children.map(flatten)];
  const result = deserialize(serialize(root ? build(root) : null));
  return result ? flatten(result) : null;
}

module.exports = { roundTrip, serialize, deserialize, Codec };
