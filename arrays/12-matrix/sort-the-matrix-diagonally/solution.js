function diagonalSort(mat) {
  const diagonals = new Map();
  mat.forEach((row, r) =>
    row.forEach((v, c) => {
      if (!diagonals.has(r - c)) diagonals.set(r - c, []);
      diagonals.get(r - c).push(v);
    })
  );
  for (const values of diagonals.values()) values.sort((a, b) => b - a);
  return mat.map((row, r) => row.map((_, c) => diagonals.get(r - c).pop()));
}

module.exports = { diagonalSort };
