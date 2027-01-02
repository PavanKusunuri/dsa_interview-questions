function getResults(queries) {
  const size = 50001;
  const exists = new Array(size + 1).fill(false);
  exists[0] = exists[size] = true;
  for (const q of queries) if (q[0] === 1) exists[q[1]] = true;
  const left = exists.map((e, i) => (e ? i : i - 1));
  const right = exists.map((e, i) => (e ? i : i + 1));
  const tree = new Array(size + 2).fill(0);
  const find = (pointer, x) => {
    while (pointer[x] !== x) {
      pointer[x] = pointer[pointer[x]];
      x = pointer[x];
    }
    return x;
  };
  const raiseTo = (i, value) => {
    for (i++; i <= size + 1; i += i & -i) tree[i] = Math.max(tree[i], value);
  };
  const largest = (i) => {
    let best = 0;
    for (i++; i > 0; i &= i - 1) best = Math.max(best, tree[i]);
    return best;
  };
  let previous = 0;
  for (let p = 1; p <= size; p++) {
    if (!exists[p]) continue;
    raiseTo(p, p - previous);
    previous = p;
  }
  const result = [];
  for (let i = queries.length - 1; i >= 0; i--) {
    const [type, x, need] = queries[i];
    if (type === 2) {
      const p = find(left, x);
      result.push(Math.max(largest(p), x - p) >= need);
    } else {
      left[x] = x - 1;
      right[x] = x + 1;
      const after = find(right, x);
      raiseTo(after, after - find(left, x));
    }
  }
  return result.reverse();
}

module.exports = { getResults };
