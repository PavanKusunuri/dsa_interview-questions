function canEat(candiesCount, queries) {
  const p = [0];
  for (const c of candiesCount) p.push(p[p.length - 1] + c);
  return queries.map(([t, day, cap]) => Math.floor(p[t] / cap) <= day && day < p[t + 1]);
}

module.exports = { canEat };
