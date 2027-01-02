function palindromePath(n, edges, s, queries) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const parent = new Array(n).fill(-1);
  const depth = new Array(n).fill(0);
  const order = [0];
  for (let head = 0; head < order.length; head++) {
    const u = order[head];
    for (const v of graph[u]) {
      if (v === parent[u]) continue;
      parent[v] = u;
      depth[v] = depth[u] + 1;
      order.push(v);
    }
  }
  const size = new Array(n).fill(1);
  const heavy = new Array(n).fill(-1);
  for (let i = n - 1; i > 0; i--) {
    const u = order[i];
    const p = parent[u];
    size[p] += size[u];
    if (heavy[p] < 0 || size[u] > size[heavy[p]]) heavy[p] = u;
  }
  const top = new Array(n);
  const enter = new Array(n);
  let timer = 0;
  const stack = [0];
  while (stack.length) {
    const start = stack.pop();
    // walking the heavy child first keeps every subtree contiguous
    for (let u = start; u >= 0; u = heavy[u]) {
      top[u] = start;
      enter[u] = ++timer;
      for (const v of graph[u]) if (v !== parent[u] && v !== heavy[u]) stack.push(v);
    }
  }
  const tree = new Int32Array(n + 2);
  const toggle = (i, mask) => {
    for (; i <= n; i += i & -i) tree[i] ^= mask;
  };
  const toggleSubtree = (u, mask) => {
    toggle(enter[u], mask);
    toggle(enter[u] + size[u], mask);
  };
  const fromRoot = (u) => {
    let mask = 0;
    for (let i = enter[u]; i; i &= i - 1) mask ^= tree[i];
    return mask;
  };
  const ancestor = (u, v) => {
    while (top[u] !== top[v]) {
      if (depth[top[u]] < depth[top[v]]) [u, v] = [v, u];
      u = parent[top[u]];
    }
    return depth[u] < depth[v] ? u : v;
  };
  const bitOf = (c) => 1 << (c.charCodeAt(0) - 97);
  const bits = [...s].map(bitOf);
  for (let u = 0; u < n; u++) toggleSubtree(u, bits[u]);
  const answer = [];
  for (const query of queries) {
    const [kind, first, second] = query.split(' ');
    const u = Number(first);
    if (kind === 'update') {
      const bit = bitOf(second);
      toggleSubtree(u, bits[u] ^ bit);
      bits[u] = bit;
    } else {
      const v = Number(second);
      const mask = fromRoot(u) ^ fromRoot(v) ^ bits[ancestor(u, v)];
      answer.push((mask & (mask - 1)) === 0);
    }
  }
  return answer;
}

module.exports = { palindromePath };
