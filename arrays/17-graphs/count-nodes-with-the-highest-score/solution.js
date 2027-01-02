function countHighestScoreNodes(parents) {
  const n = parents.length;
  const children = parents.map(() => []);
  for (let i = 1; i < n; i++) children[parents[i]].push(i);
  const order = [0];
  for (const node of order) for (const child of children[node]) order.push(child);
  const size = new Array(n).fill(1);
  for (let i = n - 1; i > 0; i--) size[parents[order[i]]] += size[order[i]];
  let best = 0;
  let count = 0;
  for (let node = 0; node < n; node++) {
    let score = n - size[node] || 1;
    for (const child of children[node]) score *= size[child];
    if (score > best) {
      best = score;
      count = 0;
    }
    if (score === best) count++;
  }
  return count;
}

module.exports = { countHighestScoreNodes };
