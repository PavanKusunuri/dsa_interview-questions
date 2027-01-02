function minMaxGame(nums) {
  let row = nums;
  while (row.length > 1) {
    row = Array.from({ length: row.length / 2 }, (_, i) =>
      i % 2 ? Math.max(row[2 * i], row[2 * i + 1]) : Math.min(row[2 * i], row[2 * i + 1])
    );
  }
  return row[0];
}

module.exports = { minMaxGame };
