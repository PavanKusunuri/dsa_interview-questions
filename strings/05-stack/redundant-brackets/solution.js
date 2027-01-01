function hasRedundantBrackets(s) {
  const stack = [];
  for (const c of s) {
    if (c !== ')') {
      stack.push(c);
      continue;
    }
    let hasOperator = false;
    while (stack[stack.length - 1] !== '(') {
      if ('+-*/'.includes(stack.pop())) hasOperator = true;
    }
    stack.pop();
    if (!hasOperator) return true;
  }
  return false;
}

module.exports = { hasRedundantBrackets };
