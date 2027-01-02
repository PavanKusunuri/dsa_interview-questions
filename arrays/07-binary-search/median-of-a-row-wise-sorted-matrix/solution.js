// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function matrixMedian(grid) {
  const half = Math.floor((grid.length * grid[0].length) / 2);
  let low = Math.min(...grid.map((row) => row[0]));
  let high = Math.max(...grid.map((row) => row[row.length - 1]));
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (grid.reduce((total, row) => total + upperBound(row, mid), 0) > half) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { matrixMedian };
