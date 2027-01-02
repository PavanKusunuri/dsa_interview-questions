function colorTheArray(n, queries) {
  const colors = new Array(n).fill(0);
  let pairs = 0;
  return queries.map(([i, color]) => {
    for (const j of [i - 1, i + 1]) {
      if (j < 0 || j >= n) continue;
      if (colors[i] && colors[j] === colors[i]) pairs--;
      if (colors[j] === color) pairs++;
    }
    colors[i] = color;
    return pairs;
  });
}

module.exports = { colorTheArray };
