function checkValidCuts(n, rectangles) {
  const blocks = (low, high) => {
    let count = 0;
    let end = 0;
    for (const r of [...rectangles].sort((a, b) => a[low] - b[low])) {
      if (r[low] >= end) count++;
      end = Math.max(end, r[high]);
    }
    return count;
  };
  return blocks(0, 2) >= 3 || blocks(1, 3) >= 3;
}

module.exports = { checkValidCuts };
