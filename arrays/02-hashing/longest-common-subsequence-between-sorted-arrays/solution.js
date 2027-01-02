function longestCommonSubsequence(arrays) {
  const count = new Map();
  for (const array of arrays) for (const x of array) count.set(x, (count.get(x) ?? 0) + 1);
  return arrays[0].filter((x) => count.get(x) === arrays.length);
}

module.exports = { longestCommonSubsequence };
