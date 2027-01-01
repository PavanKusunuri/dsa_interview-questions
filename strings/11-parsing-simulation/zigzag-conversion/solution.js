function convert(s, numRows) {
  if (numRows === 1) return s;
  const rows = new Array(numRows).fill('');
  let row = 0;
  let step = 1;
  for (const c of s) {
    rows[row] += c;
    if (row === 0) step = 1;
    else if (row === numRows - 1) step = -1;
    row += step;
  }
  return rows.join('');
}

module.exports = { convert };
