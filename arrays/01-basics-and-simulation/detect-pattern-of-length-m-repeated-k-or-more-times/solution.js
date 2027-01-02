function containsPattern(arr, m, k) {
  let run = 0;
  for (let i = 0; i + m < arr.length; i++) {
    run = arr[i] === arr[i + m] ? run + 1 : 0;
    if (run === (k - 1) * m) return true;
  }
  return false;
}

module.exports = { containsPattern };
