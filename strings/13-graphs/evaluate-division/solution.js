function calcEquation(equations, values, queries) {
  const graph = new Map();
  const link = (a, b, w) => {
    if (!graph.has(a)) graph.set(a, new Map());
    graph.get(a).set(b, w);
  };
  equations.forEach(([a, b], i) => {
    link(a, b, values[i]);
    link(b, a, 1 / values[i]);
  });
  const solve = (source, target) => {
    if (!graph.has(source) || !graph.has(target)) return -1;
    const stack = [[source, 1]];
    const seen = new Set([source]);
    while (stack.length) {
      const [node, product] = stack.pop();
      if (node === target) return product;
      for (const [neighbour, weight] of graph.get(node)) {
        if (seen.has(neighbour)) continue;
        seen.add(neighbour);
        stack.push([neighbour, product * weight]);
      }
    }
    return -1;
  };
  return queries.map(([a, b]) => solve(a, b));
}

module.exports = { calcEquation };
