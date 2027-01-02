function checkIfExist(arr) {
  const seen = new Set();
  for (const x of arr) {
    if (seen.has(2 * x) || seen.has(x / 2)) return true;
    seen.add(x);
  }
  return false;
}

module.exports = { checkIfExist };
