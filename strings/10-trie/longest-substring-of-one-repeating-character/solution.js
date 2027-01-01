function longestRepeating(s, queryCharacters, queryIndices) {
  const chars = [...s];
  const n = s.length;
  const prefix = new Int32Array(4 * n);
  const suffix = new Int32Array(4 * n);
  const best = new Int32Array(4 * n);

  const pull = (node, low, mid, high) => {
    const left = 2 * node;
    const right = left + 1;
    prefix[node] = prefix[left];
    suffix[node] = suffix[right];
    best[node] = Math.max(best[left], best[right]);
    if (chars[mid] !== chars[mid + 1]) return;
    best[node] = Math.max(best[node], suffix[left] + prefix[right]);
    if (prefix[left] === mid - low + 1) prefix[node] += prefix[right];
    if (suffix[right] === high - mid) suffix[node] += suffix[left];
  };

  const update = (node, low, high, index) => {
    if (low === high) {
      prefix[node] = suffix[node] = best[node] = 1;
      return;
    }
    const mid = (low + high) >> 1;
    if (index < 0 || index <= mid) update(2 * node, low, mid, index);
    if (index < 0 || index > mid) update(2 * node + 1, mid + 1, high, index);
    pull(node, low, mid, high);
  };

  update(1, 0, n - 1, -1);
  return queryIndices.map((index, k) => {
    chars[index] = queryCharacters[k];
    update(1, 0, n - 1, index);
    return best[1];
  });
}

module.exports = { longestRepeating };
