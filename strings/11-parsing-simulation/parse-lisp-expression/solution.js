function evaluateLisp(expression) {
  const tokens = expression.match(/\(|\)|[^\s()]+/g);
  let pos = 0;
  const parse = () => {
    const token = tokens[pos++];
    if (token !== '(') return token;
    const items = [];
    while (tokens[pos] !== ')') items.push(parse());
    pos++;
    return items;
  };
  const run = (node, scope) => {
    if (typeof node === 'string') return /^[a-z]/.test(node) ? scope[node] : Number(node);
    if (node[0] === 'add') return run(node[1], scope) + run(node[2], scope);
    if (node[0] === 'mult') return run(node[1], scope) * run(node[2], scope);
    const inner = Object.create(scope);
    for (let i = 1; i + 1 < node.length - 1; i += 2) inner[node[i]] = run(node[i + 1], inner);
    return run(node[node.length - 1], inner);
  };
  return run(parse(), Object.create(null));
}

module.exports = { evaluateLisp };
