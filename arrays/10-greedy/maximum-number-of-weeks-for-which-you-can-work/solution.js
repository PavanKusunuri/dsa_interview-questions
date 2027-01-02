function numberOfWeeks(milestones) {
  const total = milestones.reduce((a, b) => a + b, 0);
  const top = milestones.reduce((a, b) => Math.max(a, b), 0);
  return Math.min(total, 2 * (total - top) + 1);
}

module.exports = { numberOfWeeks };
