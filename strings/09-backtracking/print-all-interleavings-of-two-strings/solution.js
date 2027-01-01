function interleavings(a, b) {
  const result = [];
  const dfs = (i, j, built) => {
    if (i === a.length && j === b.length) {
      result.push(built);
      return;
    }
    if (i < a.length) dfs(i + 1, j, built + a[i]);
    if (j < b.length) dfs(i, j + 1, built + b[j]);
  };
  dfs(0, 0, '');
  return result;
}

module.exports = { interleavings };
