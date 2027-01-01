function getSmallestString(n, k) {
  const result = new Array(n).fill('a');
  let extra = k - n;
  for (let i = n - 1; i >= 0; i--) {
    const add = Math.min(25, extra);
    result[i] = String.fromCharCode(97 + add);
    extra -= add;
  }
  return result.join('');
}

module.exports = { getSmallestString };
