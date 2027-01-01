function mostPopularCreator(creators, ids, views) {
  const total = new Map();
  const best = new Map();
  creators.forEach((creator, i) => {
    total.set(creator, (total.get(creator) ?? 0) + views[i]);
    const current = best.get(creator);
    if (!current || views[i] > current[0] || (views[i] === current[0] && ids[i] < current[1])) {
      best.set(creator, [views[i], ids[i]]);
    }
  });
  const top = Math.max(...total.values());
  return [...total].filter(([, t]) => t === top).map(([creator]) => [creator, best.get(creator)[1]]);
}

module.exports = { mostPopularCreator };
