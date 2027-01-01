function tree2strFromList(values) {
  const children = [];
  const queue = values.length ? [0] : [];
  for (let head = 0, i = 1; head < queue.length; head++) {
    const node = queue[head];
    children[node] = [null, null];
    for (let side = 0; side < 2; side++, i++) {
      if (i < values.length && values[i] !== null) {
        children[node][side] = i;
        queue.push(i);
      }
    }
  }
  const write = (node) => {
    const [left, right] = children[node];
    let text = String(values[node]);
    if (left !== null || right !== null) text += `(${left !== null ? write(left) : ''})`;
    if (right !== null) text += `(${write(right)})`;
    return text;
  };
  return values.length ? write(0) : '';
}

module.exports = { tree2strFromList };
