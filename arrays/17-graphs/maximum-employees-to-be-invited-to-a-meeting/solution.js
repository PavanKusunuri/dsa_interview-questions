function maximumInvitations(favorite) {
  const n = favorite.length;
  const indegree = new Array(n).fill(0);
  for (const f of favorite) indegree[f]++;
  const depth = new Array(n).fill(1);
  const queue = [];
  for (let i = 0; i < n; i++) if (!indegree[i]) queue.push(i);
  for (const i of queue) {
    const f = favorite[i];
    depth[f] = Math.max(depth[f], depth[i] + 1);
    if (!--indegree[f]) queue.push(f);
  }
  let largest = 0;
  let pairs = 0;
  for (let i = 0; i < n; i++) {
    if (!indegree[i]) continue;
    let length = 0;
    for (let j = i; indegree[j]; j = favorite[j]) {
      indegree[j] = 0;
      length++;
    }
    if (length === 2) pairs += depth[i] + depth[favorite[i]];
    else largest = Math.max(largest, length);
  }
  return Math.max(largest, pairs);
}

module.exports = { maximumInvitations };
