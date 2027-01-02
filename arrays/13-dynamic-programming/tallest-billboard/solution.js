function tallestBillboard(rods) {
  const best = new Map([[0, 0]]); // difference -> tallest shorter side
  const keep = (diff, short) => best.set(diff, Math.max(best.get(diff) ?? 0, short));
  for (const rod of rods) {
    for (const [diff, short] of [...best]) {
      keep(diff + rod, short);
      keep(Math.abs(diff - rod), short + Math.min(diff, rod));
    }
  }
  return best.get(0);
}

module.exports = { tallestBillboard };
