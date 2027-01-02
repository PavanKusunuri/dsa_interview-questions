function matrixSumQueries(n, queries) {
  const done = [new Set(), new Set()];
  let total = 0;
  for (let i = queries.length - 1; i >= 0; i--) {
    const [kind, index, value] = queries[i];
    if (done[kind].has(index)) continue;
    done[kind].add(index);
    total += value * (n - done[1 - kind].size);
  }
  return total;
}

module.exports = { matrixSumQueries };
