function fairCandySwap(aliceSizes, bobSizes) {
  const total = (a) => a.reduce((x, y) => x + y, 0);
  const half = (total(bobSizes) - total(aliceSizes)) / 2;
  const bob = new Set(bobSizes);
  const a = aliceSizes.find((x) => bob.has(x + half));
  return [a, a + half];
}

module.exports = { fairCandySwap };
