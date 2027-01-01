function minDeletionsQueries(s, queries) {
  const n = s.length;
  const chars = [...s];
  const tree = new Int32Array(n + 1);
  const pair = new Int32Array(n);
  const total = (i) => {
    let result = 0;
    for (; i > 0; i &= i - 1) result += tree[i];
    return result;
  };
  const refresh = (i) => {
    if (i <= 0 || i >= n) return;
    const value = chars[i] === chars[i - 1] ? 1 : 0;
    const delta = value - pair[i];
    if (!delta) return;
    pair[i] = value;
    for (let k = i; k <= n; k += k & -k) tree[k] += delta;
  };
  for (let i = 1; i < n; i++) refresh(i);
  const result = [];
  for (const query of queries) {
    if (query[0] === 1) {
      const j = query[1];
      chars[j] = chars[j] === 'A' ? 'B' : 'A';
      refresh(j);
      refresh(j + 1);
    } else result.push(total(query[2]) - total(query[1]));
  }
  return result;
}

module.exports = { minDeletionsQueries };
