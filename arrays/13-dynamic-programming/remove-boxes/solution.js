function removeBoxes(boxes) {
  const memo = new Map();
  const best = (i, j, extra) => {
    if (i > j) return 0;
    while (i < j && boxes[i + 1] === boxes[i]) {
      i++;
      extra++;
    }
    const key = (i * 100 + j) * 100 + extra;
    if (memo.has(key)) return memo.get(key);
    let result = (extra + 1) ** 2 + best(i + 1, j, 0);
    for (let m = i + 1; m <= j; m++) {
      if (boxes[m] === boxes[i]) result = Math.max(result, best(i + 1, m - 1, 0) + best(m, j, extra + 1));
    }
    memo.set(key, result);
    return result;
  };
  return best(0, boxes.length - 1, 0);
}

module.exports = { removeBoxes };
