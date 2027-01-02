function matrixSum(nums) {
  const rows = nums.map((row) => [...row].sort((a, b) => a - b));
  return rows[0].reduce((total, _, c) => total + rows.reduce((m, row) => Math.max(m, row[c]), 0), 0);
}

module.exports = { matrixSum };
