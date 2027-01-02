function imageSmoother(img) {
  return img.map((row, r) =>
    row.map((_, c) => {
      let sum = 0;
      let count = 0;
      for (let i = r - 1; i <= r + 1; i++) {
        for (let j = c - 1; j <= c + 1; j++) {
          if (img[i]?.[j] === undefined) continue;
          sum += img[i][j];
          count++;
        }
      }
      return Math.floor(sum / count);
    })
  );
}

module.exports = { imageSmoother };
