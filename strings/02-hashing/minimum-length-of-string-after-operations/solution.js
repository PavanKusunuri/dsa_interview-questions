function minimumLengthAfterOperations(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  return Object.values(count).reduce((t, v) => t + (v % 2 ? 1 : 2), 0);
}

module.exports = { minimumLengthAfterOperations };
