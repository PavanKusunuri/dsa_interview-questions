function minimumScore(nums, edges) {
  const n = nums.length;
  const graph = nums.map(() => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const enter = new Array(n).fill(0);
  const leave = new Array(n).fill(0);
  const below = [...nums];
  let clock = 0;
  const walk = (node, parent) => {
    enter[node] = clock++;
    for (const other of graph[node]) {
      if (other === parent) continue;
      walk(other, node);
      below[node] ^= below[other];
    }
    leave[node] = clock;
  };
  walk(0, -1);
  const total = below[0];
  const inside = (a, b) => enter[a] <= enter[b] && enter[b] < leave[a];
  let best = Infinity;
  for (let a = 1; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      let parts;
      if (inside(a, b)) parts = [below[b], below[a] ^ below[b], total ^ below[a]];
      else if (inside(b, a)) parts = [below[a], below[b] ^ below[a], total ^ below[b]];
      else parts = [below[a], below[b], total ^ below[a] ^ below[b]];
      best = Math.min(best, Math.max(...parts) - Math.min(...parts));
    }
  }
  return best;
}

module.exports = { minimumScore };
