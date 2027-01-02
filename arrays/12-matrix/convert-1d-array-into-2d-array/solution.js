function construct2DArray(original, m, n) {
  if (original.length !== m * n) return [];
  return Array.from({ length: m }, (_, r) => original.slice(r * n, (r + 1) * n));
}

module.exports = { construct2DArray };
