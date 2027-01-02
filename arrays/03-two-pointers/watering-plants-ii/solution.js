function minimumRefill(plants, capacityA, capacityB) {
  let i = 0;
  let j = plants.length - 1;
  let a = capacityA;
  let b = capacityB;
  let refills = 0;
  for (; i < j; i++, j--) {
    if (a < plants[i]) {
      refills++;
      a = capacityA;
    }
    a -= plants[i];
    if (b < plants[j]) {
      refills++;
      b = capacityB;
    }
    b -= plants[j];
  }
  if (i === j && Math.max(a, b) < plants[i]) refills++;
  return refills;
}

module.exports = { minimumRefill };
