function numberOfNodes(n, queries) {
  const value = new Array(n + 1).fill(0);
  for (const q of queries) value[q] ^= 1;
  for (let node = 2; node <= n; node++) value[node] ^= value[node >> 1];
  return value.reduce((a, b) => a + b, 0);
}

module.exports = { numberOfNodes };
