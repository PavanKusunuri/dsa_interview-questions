function basicCalculatorIV(expression, evalvars, evalints) {
  const known = new Map(evalvars.map((v, i) => [v, evalints[i]]));
  const tokens = expression.match(/\d+|[a-z]+|[()+\-*]/g);
  let pos = 0;
  const factor = () => {
    const token = tokens[pos++];
    if (token === '(') {
      const value = expr();
      pos++;
      return value;
    }
    if (/^\d/.test(token)) return new Map([['', Number(token)]]);
    return known.has(token) ? new Map([['', known.get(token)]]) : new Map([[token, 1]]);
  };
  const term = () => {
    let value = factor();
    while (tokens[pos] === '*') {
      pos++;
      const other = factor();
      const product = new Map();
      for (const [a, x] of value) {
        for (const [b, y] of other) {
          const key = [...a.split('*'), ...b.split('*')].filter(Boolean).sort().join('*');
          product.set(key, (product.get(key) ?? 0) + x * y);
        }
      }
      value = product;
    }
    return value;
  };
  const expr = () => {
    const value = term();
    while (tokens[pos] === '+' || tokens[pos] === '-') {
      const sign = tokens[pos++] === '+' ? 1 : -1;
      for (const [key, x] of term()) value.set(key, (value.get(key) ?? 0) + sign * x);
    }
    return value;
  };
  const degree = (k) => (k ? k.split('*').length : 0);
  return [...expr()]
    .filter(([, v]) => v)
    .sort(([a], [b]) => degree(b) - degree(a) || (a < b ? -1 : 1))
    .map(([k, v]) => (k ? `${v}*${k}` : String(v)));
}

module.exports = { basicCalculatorIV };
