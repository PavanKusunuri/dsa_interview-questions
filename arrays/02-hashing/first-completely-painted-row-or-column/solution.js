function firstCompleteIndex(arr, mat) {
  const m = mat.length;
  const n = mat[0].length;
  const where = new Map();
  mat.forEach((row, r) => row.forEach((v, c) => where.set(v, [r, c])));
  const rows = new Array(m).fill(0);
  const cols = new Array(n).fill(0);
  for (let i = 0; i < arr.length; i++) {
    const [r, c] = where.get(arr[i]);
    if (++rows[r] === n || ++cols[c] === m) return i;
  }
}

module.exports = { firstCompleteIndex };
