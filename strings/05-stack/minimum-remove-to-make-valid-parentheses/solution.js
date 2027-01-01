function minRemoveToMakeValid(s) {
  const chars = s.split('');
  const stack = [];
  chars.forEach((c, i) => {
    if (c === '(') stack.push(i);
    else if (c === ')') {
      if (stack.length) stack.pop();
      else chars[i] = '';
    }
  });
  for (const i of stack) chars[i] = '';
  return chars.join('');
}

module.exports = { minRemoveToMakeValid };
