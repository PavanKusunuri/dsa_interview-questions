function deserialize(s) {
  let parsed;
  if (s[0] !== '[') parsed = Number(s);
  else {
    const stack = [[]];
    for (const token of s.match(/-?\d+|\[|\]/g)) {
      if (token === '[') stack.push([]);
      else if (token === ']') {
        const done = stack.pop();
        stack[stack.length - 1].push(done);
      } else stack[stack.length - 1].push(Number(token));
    }
    parsed = stack[0][0];
  }
  // LeetCode provides NestedInteger and expects it back; the tests compare plain numbers and arrays
  if (typeof NestedInteger === 'undefined') return parsed;
  const wrap = (value) => {
    const node = new NestedInteger();
    if (typeof value === 'number') node.setInteger(value);
    else for (const item of value) node.add(wrap(item));
    return node;
  };
  return wrap(parsed);
}

module.exports = { deserialize };
