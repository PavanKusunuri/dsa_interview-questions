function minDominoRotations(tops, bottoms) {
  let best = Infinity;
  for (const target of [tops[0], bottoms[0]]) {
    if (!tops.every((t, i) => t === target || bottoms[i] === target)) continue;
    for (const row of [tops, bottoms]) best = Math.min(best, row.filter((x) => x !== target).length);
  }
  return best === Infinity ? -1 : best;
}

module.exports = { minDominoRotations };
