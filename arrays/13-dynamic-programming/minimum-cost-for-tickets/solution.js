function mincostTickets(days, costs) {
  const travel = new Set(days);
  const last = days[days.length - 1];
  const best = new Array(last + 1).fill(0);
  for (let d = 1; d <= last; d++) {
    best[d] = travel.has(d)
      ? Math.min(...[1, 7, 30].map((span, i) => best[Math.max(0, d - span)] + costs[i]))
      : best[d - 1];
  }
  return best[last];
}

module.exports = { mincostTickets };
