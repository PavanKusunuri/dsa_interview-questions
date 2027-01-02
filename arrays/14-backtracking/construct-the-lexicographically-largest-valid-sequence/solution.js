function constructDistancedSequence(n) {
  const result = new Array(2 * n - 1).fill(0);
  const used = new Set();
  const fill = (i) => {
    if (i === result.length) return true;
    if (result[i]) return fill(i + 1);
    for (let v = n; v > 0; v--) {
      const j = v > 1 ? i + v : i;
      if (used.has(v) || j >= result.length || result[j]) continue;
      result[i] = result[j] = v;
      used.add(v);
      if (fill(i + 1)) return true;
      result[i] = result[j] = 0;
      used.delete(v);
    }
    return false;
  };
  fill(0);
  return result;
}

module.exports = { constructDistancedSequence };
