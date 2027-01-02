function unhappyFriends(n, preferences, pairs) {
  const rank = preferences.map((p) => new Map(p.map((friend, i) => [friend, i])));
  const partner = new Array(n);
  for (const [x, y] of pairs) {
    partner[x] = y;
    partner[y] = x;
  }
  let total = 0;
  for (let x = 0; x < n; x++) {
    const better = preferences[x].slice(0, rank[x].get(partner[x]));
    if (better.some((u) => rank[u].get(x) < rank[u].get(partner[u]))) total++;
  }
  return total;
}

module.exports = { unhappyFriends };
