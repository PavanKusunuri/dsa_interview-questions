function maxPotholes(road, budget) {
  const runs = (road.match(/x+/g) ?? []).map((r) => r.length).sort((a, b) => b - a);
  let fixed = 0;
  for (const size of runs) {
    const take = Math.min(size, budget - 1);
    if (take <= 0) break;
    fixed += take;
    budget -= take + 1;
  }
  return fixed;
}

module.exports = { maxPotholes };
