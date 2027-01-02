// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function kthSmallest(par, vals, queries) {
  const n = par.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[par[i]].push(i);
  const order = [0];
  const path = [...vals];
  for (const node of order) {
    for (const child of children[node]) {
      path[child] ^= path[node];
      order.push(child);
    }
  }
  const asked = Array.from({ length: n }, () => []);
  queries.forEach(([u, k], j) => asked[u].push([j, k]));
  const result = new Array(queries.length).fill(-1);
  const sorted = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const node = order[i];
    const groups = children[node].map((c) => sorted[c]).sort((a, b) => b.length - a.length);
    const values = groups.length ? groups[0] : [];
    const extra = groups.slice(1).flat();
    extra.push(path[node]);
    for (const v of extra) {
      const at = lowerBound(values, v);
      if (values[at] !== v) values.splice(at, 0, v);
    }
    sorted[node] = values;
    for (const [j, k] of asked[node]) if (k <= values.length) result[j] = values[k - 1];
  }
  return result;
}

module.exports = { kthSmallest };
