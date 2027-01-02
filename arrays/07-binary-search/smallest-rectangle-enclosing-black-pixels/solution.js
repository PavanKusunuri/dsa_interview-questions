function minArea(image, x, y) {
  const m = image.length;
  const n = image[0].length;
  const first = (low, high, test) => {
    while (low < high) {
      const mid = (low + high) >> 1;
      if (test(mid)) high = mid;
      else low = mid + 1;
    }
    return low;
  };
  const row = (r) => image[r].includes('1');
  const col = (c) => image.some((line) => line[c] === '1');
  const top = first(0, x, row);
  const bottom = first(x + 1, m, (r) => !row(r));
  const left = first(0, y, col);
  const right = first(y + 1, n, (c) => !col(c));
  return (bottom - top) * (right - left);
}

module.exports = { minArea };
