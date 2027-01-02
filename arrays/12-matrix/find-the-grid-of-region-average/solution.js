function resultGrid(image, threshold) {
  const m = image.length;
  const n = image[0].length;
  const total = image.map((row) => row.map(() => 0));
  const count = image.map((row) => row.map(() => 0));
  for (let r = 0; r + 2 < m; r++) {
    for (let c = 0; c + 2 < n; c++) {
      let smooth = true;
      let sum = 0;
      for (let x = r; x < r + 3; x++) {
        for (let y = c; y < c + 3; y++) {
          sum += image[x][y];
          if (x + 1 < r + 3 && Math.abs(image[x][y] - image[x + 1][y]) > threshold) smooth = false;
          if (y + 1 < c + 3 && Math.abs(image[x][y] - image[x][y + 1]) > threshold) smooth = false;
        }
      }
      if (!smooth) continue;
      for (let x = r; x < r + 3; x++) {
        for (let y = c; y < c + 3; y++) {
          total[x][y] += Math.floor(sum / 9);
          count[x][y]++;
        }
      }
    }
  }
  return image.map((row, r) => row.map((v, c) => (count[r][c] ? Math.floor(total[r][c] / count[r][c]) : v)));
}

module.exports = { resultGrid };
