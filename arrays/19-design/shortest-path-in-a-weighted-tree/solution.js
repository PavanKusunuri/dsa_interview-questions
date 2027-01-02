function treeQueries(n, edges, queries) {
  const adjacent = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of edges) {
    adjacent[u].push([v, w]);
    adjacent[v].push([u, w]);
  }
  const parent = new Array(n + 1).fill(0);
  const weight = new Array(n + 1).fill(0);
  const enter = new Array(n + 1).fill(0);
  const leave = new Array(n + 1).fill(0);
  const stack = [[1, false]];
  let clock = 0;
  while (stack.length) {
    const [node, done] = stack.pop();
    if (done) {
      leave[node] = clock;
      continue;
    }
    enter[node] = ++clock;
    stack.push([node, true]);
    for (const [child, w] of adjacent[node]) {
      if (child === parent[node]) continue;
      parent[child] = node;
      weight[child] = w;
      stack.push([child, false]);
    }
  }
  const tree = new Array(n + 2).fill(0);
  const add = (i, value) => {
    for (; i <= n; i += i & -i) tree[i] += value;
  };
  const shift = (node, value) => {
    add(enter[node], value);
    add(leave[node] + 1, -value);
  };
  for (let node = 2; node <= n; node++) shift(node, weight[node]);
  const result = [];
  for (const [type, u, v, w] of queries) {
    if (type === 1) {
      const child = parent[v] === u ? v : u;
      shift(child, w - weight[child]);
      weight[child] = w;
    } else {
      let total = 0;
      for (let i = enter[u]; i > 0; i &= i - 1) total += tree[i];
      result.push(total);
    }
  }
  return result;
}

module.exports = { treeQueries };
