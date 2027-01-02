// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function maxSumSubmatrix(matrix, k) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  let best = -Infinity;
  for (let left = 0; left < cols; left++) {
    const sums = new Array(rows).fill(0);
    for (let right = left; right < cols; right++) {
      for (let r = 0; r < rows; r++) sums[r] += matrix[r][right];
      const seen = [0];
      let prefix = 0;
      for (const x of sums) {
        prefix += x;
        const i = lowerBound(seen, prefix - k);
        if (i < seen.length) best = Math.max(best, prefix - seen[i]);
        seen.splice(lowerBound(seen, prefix), 0, prefix);
      }
    }
  }
  return best;
}

module.exports = { maxSumSubmatrix };
