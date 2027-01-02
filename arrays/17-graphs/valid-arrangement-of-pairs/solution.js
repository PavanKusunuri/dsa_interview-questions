function validArrangement(pairs) {
  const graph = new Map();
  const balance = new Map();
  for (const [a, b] of pairs) {
    if (!graph.has(a)) graph.set(a, []);
    graph.get(a).push(b);
    balance.set(a, (balance.get(a) ?? 0) + 1);
    balance.set(b, (balance.get(b) ?? 0) - 1);
  }
  let start = pairs[0][0];
  for (const [v, d] of balance) if (d === 1) start = v;
  const path = [];
  const stack = [start];
  while (stack.length) {
    const next = graph.get(stack[stack.length - 1]);
    if (next?.length) stack.push(next.pop());
    else path.push(stack.pop());
  }
  path.reverse();
  return path.slice(1).map((b, i) => [path[i], b]);
}

module.exports = { validArrangement };
