function flipgame(fronts, backs) {
  const stuck = new Set(fronts.filter((a, i) => a === backs[i]));
  const good = [...fronts, ...backs].filter((x) => !stuck.has(x));
  return good.length ? Math.min(...good) : 0;
}

module.exports = { flipgame };
