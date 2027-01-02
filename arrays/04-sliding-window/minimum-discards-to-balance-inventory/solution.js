function minArrivalsToDiscard(arrivals, w, m) {
  const kept = new Array(arrivals.length).fill(false);
  const count = new Map();
  let discarded = 0;
  arrivals.forEach((x, i) => {
    if (i >= w && kept[i - w]) count.set(arrivals[i - w], count.get(arrivals[i - w]) - 1);
    if ((count.get(x) ?? 0) < m) {
      count.set(x, (count.get(x) ?? 0) + 1);
      kept[i] = true;
    } else discarded++;
  });
  return discarded;
}

module.exports = { minArrivalsToDiscard };
