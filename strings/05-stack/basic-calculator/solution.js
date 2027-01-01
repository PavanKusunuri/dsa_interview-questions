function calculate(s) {
  let total = 0;
  let number = 0;
  let sign = 1;
  const stack = [];
  for (const c of s) {
    if (c >= '0' && c <= '9') number = number * 10 + Number(c);
    else if (c === '+' || c === '-') {
      total += sign * number;
      number = 0;
      sign = c === '+' ? 1 : -1;
    } else if (c === '(') {
      stack.push([total, sign]);
      total = 0;
      sign = 1;
    } else if (c === ')') {
      total += sign * number;
      number = 0;
      const [previous, outerSign] = stack.pop();
      total = previous + outerSign * total;
    }
  }
  return total + sign * number;
}

module.exports = { calculate };
