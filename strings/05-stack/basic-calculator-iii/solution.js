function calculateIii(s) {
  const text = s.replace(/ /g, '') + '+';
  let i = 0;
  const evaluate = () => {
    const stack = [];
    let number = 0;
    let operator = '+';
    while (i < text.length) {
      const c = text[i++];
      if (c >= '0' && c <= '9') number = number * 10 + Number(c);
      else if (c === '(') number = evaluate();
      else {
        if (operator === '+') stack.push(number);
        else if (operator === '-') stack.push(-number);
        else if (operator === '*') stack.push(stack.pop() * number);
        else stack.push(Math.trunc(stack.pop() / number));
        if (c === ')') break;
        number = 0;
        operator = c;
      }
    }
    return stack.reduce((a, b) => a + b, 0);
  };
  return evaluate();
}

module.exports = { calculateIii };
