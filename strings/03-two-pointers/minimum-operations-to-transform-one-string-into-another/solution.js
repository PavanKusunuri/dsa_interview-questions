function minFrontMoves(a, b) {
  const sorted = (s) => [...s].sort().join('');
  if (sorted(a) !== sorted(b)) return -1;
  let j = b.length - 1;
  for (let i = a.length - 1; i >= 0; i--) {
    if (a[i] === b[j]) j--;
  }
  return j + 1;
}

module.exports = { minFrontMoves };
