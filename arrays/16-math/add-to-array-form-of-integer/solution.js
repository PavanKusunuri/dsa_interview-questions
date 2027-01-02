function addToArrayForm(num, k) {
  const result = [];
  for (let i = num.length - 1; i >= 0 || k; i--) {
    if (i >= 0) k += num[i];
    result.push(k % 10);
    k = Math.floor(k / 10);
  }
  return result.reverse();
}

module.exports = { addToArrayForm };
