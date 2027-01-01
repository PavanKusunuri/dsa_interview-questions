function numTilePossibilities(tiles) {
  const count = {};
  for (const c of tiles) count[c] = (count[c] ?? 0) + 1;
  const backtrack = () => {
    let total = 0;
    for (const c in count) {
      if (!count[c]) continue;
      count[c]--;
      total += 1 + backtrack();
      count[c]++;
    }
    return total;
  };
  return backtrack();
}

module.exports = { numTilePossibilities };
