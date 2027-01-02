function kthLargestValue(matrix, k) {
  const values = [];
  const above = new Array(matrix[0].length).fill(0);
  for (const row of matrix) {
    let running = 0;
    row.forEach((v, c) => {
      running ^= v;
      above[c] ^= running;
      values.push(above[c]);
    });
  }
  return values.sort((a, b) => b - a)[k - 1];
}

module.exports = { kthLargestValue };
