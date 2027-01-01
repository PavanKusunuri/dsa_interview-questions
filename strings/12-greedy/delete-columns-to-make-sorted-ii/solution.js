function minDeletionSizeIi(strs) {
  let settled = new Array(strs.length - 1).fill(false);
  let deleted = 0;
  for (let c = 0; c < strs[0].length; c++) {
    if (settled.some((done, i) => !done && strs[i][c] > strs[i + 1][c])) deleted++;
    else settled = settled.map((done, i) => done || strs[i][c] < strs[i + 1][c]);
  }
  return deleted;
}

module.exports = { minDeletionSizeIi };
