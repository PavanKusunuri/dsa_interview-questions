function maximumScore(scores, edges) {
  let near = scores.map(() => []);
  for (const [a, b] of edges) {
    near[a].push(b);
    near[b].push(a);
  }
  near = near.map((items) => items.sort((x, y) => scores[y] - scores[x]).slice(0, 3));
  let best = -1;
  for (const [a, b] of edges) {
    for (const c of near[a]) {
      for (const d of near[b]) {
        if (c !== b && d !== a && c !== d) best = Math.max(best, scores[a] + scores[b] + scores[c] + scores[d]);
      }
    }
  }
  return best;
}

module.exports = { maximumScore };
