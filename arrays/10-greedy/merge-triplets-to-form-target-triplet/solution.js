function mergeTriplets(triplets, target) {
  const reached = new Set();
  for (const t of triplets) {
    if (t.some((v, i) => v > target[i])) continue;
    t.forEach((v, i) => v === target[i] && reached.add(i));
  }
  return reached.size === 3;
}

module.exports = { mergeTriplets };
