function minimumHealth(damage, armor) {
  const largest = damage.reduce((a, b) => Math.max(a, b));
  return damage.reduce((a, b) => a + b, 0) - Math.min(largest, armor) + 1;
}

module.exports = { minimumHealth };
