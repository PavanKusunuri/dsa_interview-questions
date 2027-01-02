function numberOfComponents(properties, k) {
  const sets = properties.map((row) => new Set(row));
  const unseen = new Set(sets.keys());
  let components = 0;
  for (let start = 0; start < sets.length; start++) {
    if (!unseen.has(start)) continue;
    unseen.delete(start);
    components++;
    const stack = [start];
    while (stack.length) {
      const i = stack.pop();
      for (const j of unseen) {
        if ([...sets[i]].filter((x) => sets[j].has(x)).length >= k) {
          unseen.delete(j);
          stack.push(j);
        }
      }
    }
  }
  return components;
}

module.exports = { numberOfComponents };
