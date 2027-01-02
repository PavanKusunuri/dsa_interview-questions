function smallestCommonElement(mat) {
  const count = new Map();
  for (const row of mat) for (const x of row) count.set(x, (count.get(x) ?? 0) + 1);
  return mat[0].find((x) => count.get(x) === mat.length) ?? -1;
}

module.exports = { smallestCommonElement };
