function countCoveredBuildings(n, buildings) {
  const rows = new Map();
  const cols = new Map();
  const widen = (map, key, value) => {
    const range = map.get(key);
    if (!range) map.set(key, [value, value]);
    else {
      range[0] = Math.min(range[0], value);
      range[1] = Math.max(range[1], value);
    }
  };
  for (const [x, y] of buildings) {
    widen(rows, x, y);
    widen(cols, y, x);
  }
  return buildings.filter(([x, y]) => {
    const [low, high] = rows.get(x);
    const [first, last] = cols.get(y);
    return low < y && y < high && first < x && x < last;
  }).length;
}

module.exports = { countCoveredBuildings };
