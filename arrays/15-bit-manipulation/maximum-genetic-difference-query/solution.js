function maxGeneticDifference(parents, queries) {
  const children = parents.map(() => []);
  parents.forEach((p, i) => p >= 0 && children[p].push(i));
  const asked = parents.map(() => []);
  queries.forEach(([node, value], q) => asked[node].push([q, value]));
  const count = new Int32Array(1 << 19); // trie as a heap: node 1 is the root
  const result = new Array(queries.length).fill(0);
  const update = (x, delta) => {
    let node = 1;
    for (let bit = 17; bit >= 0; bit--) {
      node = 2 * node + ((x >> bit) & 1);
      count[node] += delta;
    }
  };
  const stack = [[parents.indexOf(-1), false]];
  while (stack.length) {
    const [node, leaving] = stack.pop();
    if (leaving) {
      update(node, -1);
      continue;
    }
    update(node, 1);
    for (const [q, value] of asked[node]) {
      let at = 1;
      let best = 0;
      for (let bit = 17; bit >= 0; bit--) {
        const want = 1 - ((value >> bit) & 1);
        if (count[2 * at + want]) {
          at = 2 * at + want;
          best |= 1 << bit;
        } else at = 2 * at + 1 - want;
      }
      result[q] = best;
    }
    stack.push([node, true]);
    for (const child of children[node]) stack.push([child, false]);
  }
  return result;
}

module.exports = { maxGeneticDifference };
