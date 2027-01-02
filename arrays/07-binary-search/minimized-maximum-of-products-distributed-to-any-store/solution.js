function minimizedMaximum(n, quantities) {
  let low = 1;
  let high = quantities.reduce((a, b) => Math.max(a, b), 0);
  while (low < high) {
    const mid = (low + high) >> 1;
    if (quantities.reduce((total, q) => total + Math.ceil(q / mid), 0) <= n) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minimizedMaximum };
