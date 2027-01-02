function constructArray(n, k) {
  const result = [];
  for (let low = 1, high = k + 1; low <= high; low++, high--) {
    result.push(low);
    if (low !== high) result.push(high);
  }
  for (let x = k + 2; x <= n; x++) result.push(x);
  return result;
}

module.exports = { constructArray };
