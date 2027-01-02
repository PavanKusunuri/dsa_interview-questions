function maxEnergyBoost(energyDrinkA, energyDrinkB) {
  let a = 0;
  let b = 0;
  energyDrinkA.forEach((x, i) => {
    [a, b] = [Math.max(a + x, b), Math.max(b + energyDrinkB[i], a)];
  });
  return Math.max(a, b);
}

module.exports = { maxEnergyBoost };
