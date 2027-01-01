function longestPath(parent, s) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  const order = [0];
  for (let head = 0; head < order.length; head++) order.push(...children[order[head]]);
  const chain = new Array(n).fill(1);
  let best = 1;
  for (let k = n - 1; k > 0; k--) {
    const node = order[k];
    const up = parent[node];
    if (s[node] !== s[up]) {
      best = Math.max(best, chain[up] + chain[node]);
      chain[up] = Math.max(chain[up], chain[node] + 1);
    }
  }
  return best;
}

module.exports = { longestPath };
