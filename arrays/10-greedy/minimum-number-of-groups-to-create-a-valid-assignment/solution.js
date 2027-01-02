function minGroupsForValidAssignment(balls) {
  const count = new Map();
  for (const x of balls) count.set(x, (count.get(x) ?? 0) + 1);
  const counts = [...count.values()];
  for (let size = Math.min(...counts); size > 0; size--) {
    if (counts.every((c) => c % size <= Math.floor(c / size))) {
      return counts.reduce((total, c) => total + Math.ceil(c / (size + 1)), 0);
    }
  }
}

module.exports = { minGroupsForValidAssignment };
