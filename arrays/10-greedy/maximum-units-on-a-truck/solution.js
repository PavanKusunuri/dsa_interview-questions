function maximumUnits(boxTypes, truckSize) {
  let total = 0;
  for (const [count, units] of [...boxTypes].sort((a, b) => b[1] - a[1])) {
    const take = Math.min(count, truckSize);
    total += take * units;
    truckSize -= take;
  }
  return total;
}

module.exports = { maximumUnits };
