function infixToPostfix(expression) {
  const precedence = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
  let output = '';
  const stack = [];
  const top = () => stack[stack.length - 1];
  for (const c of expression) {
    if (c === '(') stack.push(c);
    else if (c === ')') {
      while (top() !== '(') output += stack.pop();
      stack.pop();
    } else if (c in precedence) {
      while (
        stack.length &&
        top() !== '(' &&
        (precedence[top()] > precedence[c] || (precedence[top()] === precedence[c] && c !== '^'))
      ) {
        output += stack.pop();
      }
      stack.push(c);
    } else output += c;
  }
  return output + stack.reverse().join('');
}

module.exports = { infixToPostfix };
