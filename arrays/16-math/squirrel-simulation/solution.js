function minDistance(height, width, tree, squirrel, nuts) {
  const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  let total = 0;
  let saving = -Infinity;
  for (const nut of nuts) {
    total += 2 * dist(nut, tree);
    saving = Math.max(saving, dist(nut, tree) - dist(nut, squirrel));
  }
  return total - saving;
}

module.exports = { minDistance };
