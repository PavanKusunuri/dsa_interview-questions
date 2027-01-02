function singleDivisorTriplet(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  let total = 0;
  for (const [a, x] of count) {
    for (const [b, y] of count) {
      for (const [c, z] of count) {
        const s = a + b + c;
        if ((s % a === 0) + (s % b === 0) + (s % c === 0) !== 1) continue;
        total += x * (y - (a === b)) * (z - (a === c) - (b === c));
      }
    }
  }
  return total;
}

module.exports = { singleDivisorTriplet };
