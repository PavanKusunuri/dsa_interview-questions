function pyramidTransition(bottom, allowed) {
  const tops = new Map();
  for (const [a, b, c] of allowed) {
    if (!tops.has(a + b)) tops.set(a + b, []);
    tops.get(a + b).push(c);
  }
  const memo = new Map();
  const build = (row) => {
    if (row.length === 1) return true;
    if (memo.has(row)) return memo.get(row);
    const next = (i, built) => {
      if (i === row.length - 1) return build(built);
      return (tops.get(row.slice(i, i + 2)) ?? []).some((c) => next(i + 1, built + c));
    };
    const result = next(0, '');
    memo.set(row, result);
    return result;
  };
  return build(bottom);
}

module.exports = { pyramidTransition };
