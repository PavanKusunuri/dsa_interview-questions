function kWeakestRows(mat, k) {
  const strength = mat.map((row) => row.reduce((a, b) => a + b, 0));
  return mat
    .map((_, i) => i)
    .sort((a, b) => strength[a] - strength[b] || a - b)
    .slice(0, k);
}

module.exports = { kWeakestRows };
