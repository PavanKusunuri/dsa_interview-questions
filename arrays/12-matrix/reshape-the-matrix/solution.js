function matrixReshape(mat, r, c) {
  const flat = mat.flat();
  if (flat.length !== r * c) return mat;
  return Array.from({ length: r }, (_, i) => flat.slice(i * c, (i + 1) * c));
}

module.exports = { matrixReshape };
