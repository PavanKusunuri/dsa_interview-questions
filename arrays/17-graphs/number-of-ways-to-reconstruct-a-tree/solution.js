function checkWays(pairs) {
  const near = new Map();
  for (const [a, b] of pairs) {
    if (!near.has(a)) near.set(a, new Set());
    if (!near.has(b)) near.set(b, new Set());
    near.get(a).add(b);
    near.get(b).add(a);
  }
  const order = [...near.keys()].sort((a, b) => near.get(b).size - near.get(a).size);
  if (near.get(order[0]).size !== near.size - 1) return 0;
  const rank = new Map([[order[0], 0]]);
  let answer = 1;
  for (let i = 1; i < order.length; i++) {
    const node = order[i];
    rank.set(node, i);
    let parent = null;
    for (const v of near.get(node)) {
      if (rank.has(v) && (parent === null || rank.get(v) > rank.get(parent))) parent = v;
    }
    if (parent === null) return 0;
    for (const v of near.get(node)) if (v !== parent && !near.get(parent).has(v)) return 0;
    if (near.get(parent).size === near.get(node).size) answer = 2;
  }
  return answer;
}

module.exports = { checkWays };
