function binaryTreePaths(values) {
  const result = [];
  if (!values.length) return result;
  const queue = [String(values[0])];
  for (let head = 0, i = 1; head < queue.length; head++) {
    let leaf = true;
    for (let side = 0; side < 2; side++, i++) {
      if (i < values.length && values[i] !== null) {
        queue.push(`${queue[head]}->${values[i]}`);
        leaf = false;
      }
    }
    if (leaf) result.push(queue[head]);
  }
  return result;
}

module.exports = { binaryTreePaths };
