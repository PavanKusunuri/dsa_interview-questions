function minRunesToAdd(n, crystals, flowFrom, flowTo) {
  const graph = Array.from({ length: n }, () => []);
  const back = Array.from({ length: n }, () => []);
  flowFrom.forEach((a, i) => {
    graph[a].push(flowTo[i]);
    back[flowTo[i]].push(a);
  });
  const order = [];
  const seen = new Array(n).fill(false);
  for (let root = 0; root < n; root++) {
    if (seen[root]) continue;
    seen[root] = true;
    const stack = [[root, 0]];
    while (stack.length) {
      const top = stack[stack.length - 1];
      const child = graph[top[0]][top[1]++];
      if (child === undefined) order.push(stack.pop()[0]);
      else if (!seen[child]) {
        seen[child] = true;
        stack.push([child, 0]);
      }
    }
  }
  const part = new Array(n).fill(-1);
  let parts = 0;
  for (let i = n - 1; i >= 0; i--) {
    const root = order[i];
    if (part[root] >= 0) continue;
    part[root] = parts;
    const stack = [root];
    while (stack.length) {
      for (const other of back[stack.pop()]) {
        if (part[other] >= 0) continue;
        part[other] = parts;
        stack.push(other);
      }
    }
    parts++;
  }
  const fed = new Set(crystals.map((c) => part[c]));
  flowFrom.forEach((a, i) => {
    if (part[a] !== part[flowTo[i]]) fed.add(part[flowTo[i]]);
  });
  return parts - fed.size;
}

module.exports = { minRunesToAdd };
