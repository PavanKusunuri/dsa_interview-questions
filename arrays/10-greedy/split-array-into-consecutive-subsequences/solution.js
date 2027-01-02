function isPossible(nums) {
  const left = new Map();
  const ending = new Map();
  const add = (map, key, by) => map.set(key, (map.get(key) ?? 0) + by);
  for (const x of nums) add(left, x, 1);
  for (const x of nums) {
    if (!left.get(x)) continue;
    add(left, x, -1);
    if (ending.get(x - 1)) {
      add(ending, x - 1, -1);
      add(ending, x, 1);
    } else if (left.get(x + 1) && left.get(x + 2)) {
      add(left, x + 1, -1);
      add(left, x + 2, -1);
      add(ending, x + 2, 1);
    } else return false;
  }
  return true;
}

module.exports = { isPossible };
