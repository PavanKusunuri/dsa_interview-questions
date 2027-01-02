function maximumPoints(enemyEnergies, currentEnergy) {
  const weakest = enemyEnergies.reduce((a, b) => Math.min(a, b));
  if (currentEnergy < weakest) return 0;
  const total = enemyEnergies.reduce((a, b) => a + b, 0);
  return Math.floor((currentEnergy + total - weakest) / weakest);
}

module.exports = { maximumPoints };
