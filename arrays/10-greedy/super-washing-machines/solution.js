function findMinMoves(machines) {
  const total = machines.reduce((a, b) => a + b, 0);
  if (total % machines.length) return -1;
  const target = total / machines.length;
  let best = 0;
  let flow = 0;
  for (const load of machines) {
    flow += load - target;
    best = Math.max(best, Math.abs(flow), load - target);
  }
  return best;
}

module.exports = { findMinMoves };
