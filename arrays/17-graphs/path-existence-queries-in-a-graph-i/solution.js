function pathExistenceQueries(n, nums, maxDiff, queries) {
  const group = [0];
  for (let i = 1; i < n; i++) group.push(group[i - 1] + (nums[i] - nums[i - 1] > maxDiff ? 1 : 0));
  return queries.map(([u, v]) => group[u] === group[v]);
}

module.exports = { pathExistenceQueries };
