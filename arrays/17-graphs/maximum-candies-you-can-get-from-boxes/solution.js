function maxCandies(status, candies, keys, containedBoxes, initialBoxes) {
  const owned = new Set(initialBoxes);
  const opened = [...status];
  const done = new Set();
  const queue = initialBoxes.filter((b) => opened[b]);
  let total = 0;
  for (const box of queue) {
    if (done.has(box)) continue;
    done.add(box);
    total += candies[box];
    for (const key of keys[box]) {
      opened[key] = 1;
      if (owned.has(key)) queue.push(key);
    }
    for (const inner of containedBoxes[box]) {
      owned.add(inner);
      if (opened[inner]) queue.push(inner);
    }
  }
  return total;
}

module.exports = { maxCandies };
