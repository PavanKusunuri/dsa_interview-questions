function evaluateExpression(expression) {
  let i = 0;
  const operations = {
    add: (a, b) => a + b,
    sub: (a, b) => a - b,
    mul: (a, b) => a * b,
    div: (a, b) => a / b,
  };
  const read = () => {
    if (/[a-z]/.test(expression[i])) {
      const name = expression.slice(i, i + 3);
      i += 4;
      const a = read();
      i++;
      const b = read();
      i++;
      return operations[name](a, b);
    }
    const start = i++;
    while (/\d/.test(expression[i] ?? '')) i++;
    return BigInt(expression.slice(start, i));
  };
  return Number(read());
}

module.exports = { evaluateExpression };
