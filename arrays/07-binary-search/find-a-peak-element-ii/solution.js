function findPeakGrid(mat) {
  let low = 0;
  let high = mat.length - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (Math.max(...mat[mid]) < Math.max(...mat[mid + 1])) low = mid + 1;
    else high = mid;
  }
  return [low, mat[low].indexOf(Math.max(...mat[low]))];
}

module.exports = { findPeakGrid };
