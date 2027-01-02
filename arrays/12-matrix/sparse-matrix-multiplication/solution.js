function multiply(mat1, mat2) {
  const rows = mat2.map((row) => row.map((v, c) => [c, v]).filter((pair) => pair[1]));
  return mat1.map((row) => {
    const out = new Array(mat2[0].length).fill(0);
    row.forEach((a, k) => {
      if (a) for (const [j, b] of rows[k]) out[j] += a * b;
    });
    return out;
  });
}

module.exports = { multiply };
