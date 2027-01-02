function maxRatings(units) {
  if (units[0].length === 1) return units.reduce((total, row) => total + row[0], 0);
  let total = 0;
  let smallestSecond = Infinity;
  let lowest = Infinity;
  for (const row of units) {
    const sorted = [...row].sort((a, b) => a - b);
    total += sorted[1];
    smallestSecond = Math.min(smallestSecond, sorted[1]);
    lowest = Math.min(lowest, sorted[0]);
  }
  return total - smallestSecond + lowest;
}

module.exports = { maxRatings };
