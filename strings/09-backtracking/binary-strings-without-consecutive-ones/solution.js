function binaryStringsNo11(n) {
  const result = [];
  const dfs = (built) => {
    if (built.length === n) {
      result.push(built);
      return;
    }
    dfs(built + '0');
    if (!built.endsWith('1')) dfs(built + '1');
  };
  dfs('');
  return result;
}

module.exports = { binaryStringsNo11 };
