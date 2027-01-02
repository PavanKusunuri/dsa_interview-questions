function toArray(head) {
  // the tests pass the values as a plain array
  if (Array.isArray(head)) return [...head];
  const result = [];
  for (let node = head; node; node = node.next) result.push(node.val);
  return result;
}

module.exports = { toArray };
