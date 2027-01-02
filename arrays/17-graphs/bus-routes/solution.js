function numBusesToDestination(routes, source, target) {
  if (source === target) return 0;
  const at = new Map();
  routes.forEach((route, i) => {
    for (const stop of route) {
      if (!at.has(stop)) at.set(stop, []);
      at.get(stop).push(i);
    }
  });
  const taken = new Set();
  const seen = new Set([source]);
  let frontier = [source];
  for (let buses = 1; frontier.length; buses++) {
    const following = [];
    for (const stop of frontier) {
      for (const i of at.get(stop) ?? []) {
        if (taken.has(i)) continue;
        taken.add(i);
        for (const next of routes[i]) {
          if (next === target) return buses;
          if (!seen.has(next)) {
            seen.add(next);
            following.push(next);
          }
        }
      }
    }
    frontier = following;
  }
  return -1;
}

module.exports = { numBusesToDestination };
