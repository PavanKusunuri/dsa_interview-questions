function maximumEnergy(energy, k) {
  const total = [...energy];
  for (let i = energy.length - k - 1; i >= 0; i--) total[i] += total[i + k];
  return total.reduce((a, b) => Math.max(a, b));
}

module.exports = { maximumEnergy };
