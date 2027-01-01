function supersequences(words) {
  const letters = [...new Set(words.join(''))].sort();
  const acyclic = (doubled) => {
    const graph = new Map(letters.filter((c) => !doubled.has(c)).map((c) => [c, []]));
    const indegree = new Map([...graph.keys()].map((c) => [c, 0]));
    for (const [a, b] of words) {
      if (!graph.has(a) || !graph.has(b)) continue;
      graph.get(a).push(b);
      indegree.set(b, indegree.get(b) + 1);
    }
    const queue = [...graph.keys()].filter((c) => !indegree.get(c));
    for (let head = 0; head < queue.length; head++) {
      for (const d of graph.get(queue[head])) {
        indegree.set(d, indegree.get(d) - 1);
        if (!indegree.get(d)) queue.push(d);
      }
    }
    return queue.length === graph.size;
  };
  const byFewest = Array.from({ length: letters.length + 1 }, () => []);
  for (let mask = 0; mask < 1 << letters.length; mask++) {
    let size = 0;
    for (let m = mask; m; m &= m - 1) size++;
    byFewest[size].push(mask);
  }
  for (const masks of byFewest) {
    const found = [];
    for (const mask of masks) {
      const doubled = new Set(letters.filter((_, i) => (mask >> i) & 1));
      if (!acyclic(doubled)) continue;
      const row = new Array(26).fill(0);
      for (const c of letters) row[c.charCodeAt(0) - 97] = doubled.has(c) ? 2 : 1;
      found.push(row);
    }
    if (found.length) return found;
  }
  return [];
}

module.exports = { supersequences };
