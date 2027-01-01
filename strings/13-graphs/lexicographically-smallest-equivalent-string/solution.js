function smallestEquivalentString(s1, s2, baseStr) {
  const parent = {};
  const find = (x) => {
    while ((parent[x] ?? x) !== x) x = parent[x];
    return x;
  };
  for (let i = 0; i < s1.length; i++) {
    const x = find(s1[i]);
    const y = find(s2[i]);
    if (x !== y) parent[x > y ? x : y] = x > y ? y : x;
  }
  return [...baseStr].map(find).join('');
}

module.exports = { smallestEquivalentString };
