function shortestDistanceAfterQueries(n, queries) {
  const following = Array.from({ length: n }, (_, i) => i + 1);
  let alive = n;
  return queries.map(([u, v]) => {
    if (following[u] && following[u] < v) {
      let i = following[u];
      following[u] = v;
      while (i < v) {
        const next = following[i];
        following[i] = 0;
        alive--;
        i = next;
      }
    }
    return alive - 1;
  });
}

module.exports = { shortestDistanceAfterQueries };
