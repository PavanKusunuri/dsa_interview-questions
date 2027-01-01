function calculateIi(s) {
  const stack = [];
  let number = 0;
  let operator = '+';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c >= '0' && c <= '9') number = number * 10 + Number(c);
    if ('+-*/'.includes(c) || i === s.length - 1) {
      if (operator === '+') stack.push(number);
      else if (operator === '-') stack.push(-number);
      else if (operator === '*') stack.push(stack.pop() * number);
      else stack.push(Math.trunc(stack.pop() / number));
      number = 0;
      operator = c;
    }
  }
  return stack.reduce((a, b) => a + b, 0);
}

module.exports = { calculateIi };
