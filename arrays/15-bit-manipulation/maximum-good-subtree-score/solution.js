function goodSubtreeSum(vals, par) {
  const n = vals.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[par[i]].push(i);
  const order = [0];
  for (const node of order) order.push(...children[node]);
  const insert = (table, mask, value) => {
    const free = 1023 & ~mask;
    for (let part = free; ; part = (part - 1) & free) {
      if (table[part] + value > table[part | mask]) table[part | mask] = table[part] + value;
      if (!part) return;
    }
  };
  const solved = new Array(n);
  let total = 0;
  for (let i = n - 1; i >= 0; i--) {
    const node = order[i];
    const groups = children[node].map((c) => solved[c]).sort((a, b) => b[1].length - a[1].length);
    let table;
    let items = [];
    if (groups.length) [table, items] = groups[0];
    else {
      table = new Array(1024).fill(-Infinity);
      table[0] = 0;
    }
    const extra = groups.slice(1).flatMap((g) => g[1]);
    const digits = String(vals[node]);
    if (new Set(digits).size === digits.length) {
      extra.push([[...digits].reduce((m, d) => m | (1 << Number(d)), 0), vals[node]]);
    }
    for (const [mask, value] of extra) {
      insert(table, mask, value);
      items.push([mask, value]);
    }
    solved[node] = [table, items];
    total = (total + table.reduce((a, b) => Math.max(a, b))) % 1000000007;
  }
  return total;
}

module.exports = { goodSubtreeSum };
