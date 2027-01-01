function smallestStringWithSwaps(s, pairs) {
  const parent = [...Array(s.length).keys()];
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  for (const [a, b] of pairs) parent[find(a)] = find(b);
  const groups = new Map();
  for (let i = 0; i < s.length; i++) {
    const root = find(i);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(i);
  }
  const result = new Array(s.length);
  for (const indices of groups.values()) {
    const letters = indices.map((i) => s[i]).sort();
    indices.forEach((i, k) => (result[i] = letters[k]));
  }
  return result.join('');
}

module.exports = { smallestStringWithSwaps };
