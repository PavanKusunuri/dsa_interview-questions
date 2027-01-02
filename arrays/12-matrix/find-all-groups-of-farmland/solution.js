function findFarmland(land) {
  const result = [];
  land.forEach((row, r) =>
    row.forEach((v, c) => {
      if (!v || land[r - 1]?.[c] || row[c - 1]) return;
      let bottom = r;
      let right = c;
      while (land[bottom + 1]?.[c]) bottom++;
      while (row[right + 1]) right++;
      result.push([r, c, bottom, right]);
    })
  );
  return result;
}

module.exports = { findFarmland };
