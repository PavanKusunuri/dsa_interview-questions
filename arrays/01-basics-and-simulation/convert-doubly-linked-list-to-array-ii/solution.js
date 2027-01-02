function toArray(node) {
  // the tests pass {values: [...], start: index}
  if (node.values) {
    const nodes = node.values.map((val) => ({ val, prev: null, next: null }));
    for (let i = 1; i < nodes.length; i++) {
      nodes[i - 1].next = nodes[i];
      nodes[i].prev = nodes[i - 1];
    }
    node = nodes[node.start];
  }
  while (node.prev) node = node.prev;
  const result = [];
  for (; node; node = node.next) result.push(node.val);
  return result;
}

module.exports = { toArray };
