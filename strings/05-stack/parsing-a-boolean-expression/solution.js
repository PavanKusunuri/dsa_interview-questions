function parseBoolExpr(expression) {
  const stack = [];
  for (const c of expression) {
    if (c === ')') {
      const values = [];
      while (stack[stack.length - 1] !== '(') values.push(stack.pop() === 't');
      stack.pop();
      const operator = stack.pop();
      let result;
      if (operator === '!') result = !values[0];
      else if (operator === '&') result = values.every(Boolean);
      else result = values.some(Boolean);
      stack.push(result ? 't' : 'f');
    } else if (c !== ',') stack.push(c);
  }
  return stack[0] === 't';
}

module.exports = { parseBoolExpr };
