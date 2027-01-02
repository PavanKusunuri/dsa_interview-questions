function maxSelectedElements(nums) {
  const run = new Map();
  for (const x of [...nums].sort((a, b) => a - b)) {
    run.set(x + 1, (run.get(x) ?? 0) + 1);
    run.set(x, (run.get(x - 1) ?? 0) + 1);
  }
  return [...run.values()].reduce((a, b) => Math.max(a, b));
}

module.exports = { maxSelectedElements };
