function closestCost(baseCosts, toppingCosts, target) {
  let extras = new Set([0]);
  for (const t of toppingCosts) {
    extras = new Set([...extras].flatMap((e) => [e, e + t, e + 2 * t]));
  }
  let best = Infinity;
  for (const b of baseCosts) {
    for (const e of extras) {
      const value = b + e;
      const gap = Math.abs(value - target) - Math.abs(best - target);
      if (gap < 0 || (gap === 0 && value < best)) best = value;
    }
  }
  return best;
}

module.exports = { closestCost };
