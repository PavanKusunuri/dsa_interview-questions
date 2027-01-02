function restoreArray(adjacentPairs) {
  const near = new Map();
  for (const [a, b] of adjacentPairs) {
    if (!near.has(a)) near.set(a, []);
    if (!near.has(b)) near.set(b, []);
    near.get(a).push(b);
    near.get(b).push(a);
  }
  const result = [[...near.keys()].find((v) => near.get(v).length === 1)];
  let previous = null;
  while (result.length < near.size) {
    const current = result[result.length - 1];
    result.push(near.get(current).find((v) => v !== previous));
    previous = current;
  }
  return result;
}

module.exports = { restoreArray };
