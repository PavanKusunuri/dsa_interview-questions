function countTriplets(arr) {
  const count = new Map([[0, 1]]);
  const positions = new Map();
  let prefix = 0;
  let total = 0;
  arr.forEach((x, index) => {
    const i = index + 1;
    prefix ^= x;
    const seen = count.get(prefix) ?? 0;
    total += seen * (i - 1) - (positions.get(prefix) ?? 0);
    count.set(prefix, seen + 1);
    positions.set(prefix, (positions.get(prefix) ?? 0) + i);
  });
  return total;
}

module.exports = { countTriplets };
