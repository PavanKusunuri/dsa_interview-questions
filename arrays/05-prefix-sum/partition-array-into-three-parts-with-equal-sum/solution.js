function canThreePartsEqualSum(arr) {
  const total = arr.reduce((a, b) => a + b, 0);
  if (total % 3) return false;
  let running = 0;
  let parts = 0;
  for (const x of arr) {
    running += x;
    if (running === total / 3) {
      running = 0;
      parts++;
    }
  }
  return parts >= 3;
}

module.exports = { canThreePartsEqualSum };
