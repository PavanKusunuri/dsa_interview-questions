function minDeletionSize(strs) {
  let count = 0;
  for (let c = 0; c < strs[0].length; c++) {
    for (let r = 1; r < strs.length; r++) {
      if (strs[r][c] < strs[r - 1][c]) {
        count++;
        break;
      }
    }
  }
  return count;
}

module.exports = { minDeletionSize };
