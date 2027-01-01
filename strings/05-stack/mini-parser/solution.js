function deserialize(s) {
  if (s[0] !== '[') return Number(s);
  const stack = [[]];
  for (const token of s.match(/-?\d+|\[|\]/g)) {
    if (token === '[') stack.push([]);
    else if (token === ']') {
      const done = stack.pop();
      stack[stack.length - 1].push(done);
    } else stack[stack.length - 1].push(Number(token));
  }
  return stack[0][0];
}

module.exports = { deserialize };
