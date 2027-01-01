function minFlipOperations(s, k) {
  const n = s.length;
  const zeros = n - (s.split('1').length - 1);
  if (!zeros) return 0;
  for (let m = 1; m <= 2 * n + 2; m++) {
    const flips = m * k;
    const odd = m % 2 ? m : m - 1;
    const even = m % 2 ? m - 1 : m;
    if (flips >= zeros && (flips - zeros) % 2 === 0 && flips <= zeros * odd + (n - zeros) * even) return m;
  }
  return -1;
}

module.exports = { minFlipOperations };
