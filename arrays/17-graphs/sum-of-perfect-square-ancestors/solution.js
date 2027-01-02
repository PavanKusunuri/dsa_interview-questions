function sumOfAncestors(n, edges, nums) {
  const top = nums.reduce((a, b) => Math.max(a, b));
  const factor = Array.from({ length: top + 1 }, (_, i) => i);
  for (let p = Math.floor(Math.sqrt(top)); p > 1; p--) {
    for (let m = p * p; m <= top; m += p) factor[m] = p;
  }
  const part = new Array(top + 1).fill(1);
  for (let x = 2; x <= top; x++) {
    const p = factor[x];
    const rest = part[x / p];
    part[x] = rest % p === 0 ? rest / p : rest * p;
  }
  const adjacent = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adjacent[u].push(v);
    adjacent[v].push(u);
  }
  const seen = new Map();
  let total = 0;
  const stack = [[0, -1, false]];
  while (stack.length) {
    const [node, parent, leaving] = stack.pop();
    const key = part[nums[node]];
    if (leaving) {
      seen.set(key, seen.get(key) - 1);
      continue;
    }
    total += seen.get(key) ?? 0;
    seen.set(key, (seen.get(key) ?? 0) + 1);
    stack.push([node, parent, true]);
    for (const child of adjacent[node]) if (child !== parent) stack.push([child, node, false]);
  }
  return total;
}

module.exports = { sumOfAncestors };
