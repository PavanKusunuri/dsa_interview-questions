function maxArea(mat) {
  const m = mat.length;
  const n = mat[0].length;
  const side = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c]) side[r + 1][c + 1] = 1 + Math.min(side[r][c], side[r][c + 1], side[r + 1][c]);
    }
  }
  const fits = (k) => {
    let top = Infinity;
    let left = Infinity;
    let bottom = -Infinity;
    let right = -Infinity;
    for (let r = 1; r <= m; r++) {
      for (let c = 1; c <= n; c++) {
        if (side[r][c] < k) continue;
        top = Math.min(top, r);
        bottom = Math.max(bottom, r);
        left = Math.min(left, c);
        right = Math.max(right, c);
      }
    }
    return bottom - top >= k || right - left >= k;
  };
  let low = 0;
  let high = Math.min(m, n);
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (fits(mid)) low = mid;
    else high = mid - 1;
  }
  return low * low;
}

module.exports = { maxArea };
