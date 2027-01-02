function minNumberOfHours(initialEnergy, initialExperience, energy, experience) {
  let hours = Math.max(0, energy.reduce((a, b) => a + b, 0) + 1 - initialEnergy);
  let current = initialExperience;
  for (const e of experience) {
    if (current <= e) {
      hours += e + 1 - current;
      current = e + 1;
    }
    current += e;
  }
  return hours;
}

module.exports = { minNumberOfHours };
