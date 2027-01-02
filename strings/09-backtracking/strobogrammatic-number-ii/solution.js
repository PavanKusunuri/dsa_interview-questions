function findStrobogrammatic(n) {
  const build = (length) => {
    if (length === 0) return [''];
    if (length === 1) return ['0', '1', '8'];
    const pairs = [['1', '1'], ['6', '9'], ['8', '8'], ['9', '6']];
    if (length !== n) pairs.push(['0', '0']);
    return build(length - 2).flatMap((middle) => pairs.map(([a, b]) => a + middle + b));
  };
  return build(n);
}

module.exports = { findStrobogrammatic };
