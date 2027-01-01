function numSimilarGroups(strs) {
  const parent = strs.map((_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  strs.forEach((a, i) => {
    for (let j = 0; j < i; j++) {
      let diff = 0;
      for (let k = 0; k < a.length && diff <= 2; k++) {
        if (a[k] !== strs[j][k]) diff++;
      }
      if (diff <= 2) parent[find(i)] = find(j);
    }
  });
  return strs.filter((_, i) => find(i) === i).length;
}

module.exports = { numSimilarGroups };
