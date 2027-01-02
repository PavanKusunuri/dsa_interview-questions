function maxNumberOfFamilies(n, reservedSeats) {
  const taken = new Map();
  for (const [row, seat] of reservedSeats) taken.set(row, (taken.get(row) ?? 0) | (1 << seat));
  const [left, middle, right] = [0b0000111100, 0b0011110000, 0b1111000000];
  let total = 2 * (n - taken.size);
  for (const mask of taken.values()) {
    const count = (mask & left ? 0 : 1) + (mask & right ? 0 : 1);
    total += count || (mask & middle ? 0 : 1);
  }
  return total;
}

module.exports = { maxNumberOfFamilies };
