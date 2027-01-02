function strobogrammaticInRange(low, high) {
  const build = (length, total) => {
    if (length === 0) return [''];
    if (length === 1) return ['0', '1', '8'];
    const pairs = [['1', '1'], ['6', '9'], ['8', '8'], ['9', '6']];
    if (length !== total) pairs.push(['0', '0']);
    return build(length - 2, total).flatMap((middle) => pairs.map(([a, b]) => a + middle + b));
  };
  const atLeast = (a, b) => a.length > b.length || (a.length === b.length && a >= b);
  let count = 0;
  for (let length = low.length; length <= high.length; length++) {
    for (const x of build(length, length)) if (atLeast(x, low) && atLeast(high, x)) count++;
  }
  return count;
}

module.exports = { strobogrammaticInRange };
