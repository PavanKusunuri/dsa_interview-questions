function findLonelyPixel(picture) {
  const rows = picture.map((row) => row.filter((v) => v === 'B').length);
  const cols = picture[0].map((_, c) => picture.filter((row) => row[c] === 'B').length);
  let total = 0;
  picture.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v === 'B' && rows[r] === 1 && cols[c] === 1) total++;
    }),
  );
  return total;
}

module.exports = { findLonelyPixel };
