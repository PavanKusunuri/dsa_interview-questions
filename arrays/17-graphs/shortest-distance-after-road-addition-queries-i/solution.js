function shortestDistanceAfterQueries(n, queries) {
  const into = Array.from({ length: n }, (_, i) => (i ? [i - 1] : []));
  return queries.map(([u, v]) => {
    into[v].push(u);
    const distance = new Array(n).fill(0);
    for (let i = 1; i < n; i++) distance[i] = 1 + Math.min(...into[i].map((j) => distance[j]));
    return distance[n - 1];
  });
}

module.exports = { shortestDistanceAfterQueries };
