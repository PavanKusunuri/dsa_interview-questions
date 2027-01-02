function kthSmallest(matrix, k) {
  const n = matrix.length;
  let low = matrix[0][0];
  let high = matrix[n - 1][n - 1];
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let count = 0;
    let c = n - 1;
    for (const row of matrix) {
      while (c >= 0 && row[c] > mid) c--;
      count += c + 1;
    }
    if (count >= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { kthSmallest };
