function alienOrder(words) {
  const graph = new Map();
  for (const word of words) for (const c of word) graph.set(c, new Set());
  const indegree = new Map([...graph.keys()].map((c) => [c, 0]));
  for (let i = 1; i < words.length; i++) {
    const a = words[i - 1];
    const b = words[i];
    let k = 0;
    while (k < Math.min(a.length, b.length) && a[k] === b[k]) k++;
    if (k === Math.min(a.length, b.length)) {
      if (a.length > b.length) return '';
    } else if (!graph.get(a[k]).has(b[k])) {
      graph.get(a[k]).add(b[k]);
      indegree.set(b[k], indegree.get(b[k]) + 1);
    }
  }
  const queue = [...indegree.keys()].filter((c) => !indegree.get(c)).sort();
  for (let head = 0; head < queue.length; head++) {
    for (const next of [...graph.get(queue[head])].sort()) {
      indegree.set(next, indegree.get(next) - 1);
      if (!indegree.get(next)) queue.push(next);
    }
  }
  return queue.length === graph.size ? queue.join('') : '';
}

module.exports = { alienOrder };
