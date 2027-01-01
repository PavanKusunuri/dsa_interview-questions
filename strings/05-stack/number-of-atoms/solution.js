function countOfAtoms(formula) {
  const tokens = formula.match(/[A-Z][a-z]*|\d+|[()]/g);
  const total = new Map();
  const stack = [1];
  let number = 1;
  for (let i = tokens.length - 1; i >= 0; i--) {
    const token = tokens[i];
    if (/^\d/.test(token)) number = Number(token);
    else if (token === ')') {
      stack.push(stack[stack.length - 1] * number);
      number = 1;
    } else if (token === '(') stack.pop();
    else {
      total.set(token, (total.get(token) ?? 0) + stack[stack.length - 1] * number);
      number = 1;
    }
  }
  return [...total.keys()]
    .sort()
    .map((name) => name + (total.get(name) > 1 ? total.get(name) : ''))
    .join('');
}

module.exports = { countOfAtoms };
