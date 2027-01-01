function ahoCorasick(text, patterns) {
  const children = [new Map()];
  const fail = [0];
  const output = [[]];
  patterns.forEach((pattern, index) => {
    let node = 0;
    for (const c of pattern) {
      if (!children[node].has(c)) {
        children[node].set(c, children.length);
        children.push(new Map());
        fail.push(0);
        output.push([]);
      }
      node = children[node].get(c);
    }
    output[node].push(index);
  });
  const queue = [...children[0].values()];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    for (const [c, child] of children[node]) {
      let link = fail[node];
      while (link && !children[link].has(c)) link = fail[link];
      fail[child] = children[link].get(c) ?? 0;
      if (fail[child] === child) fail[child] = 0;
      output[child].push(...output[fail[child]]);
      queue.push(child);
    }
  }
  const counts = new Array(patterns.length).fill(0);
  let node = 0;
  for (const c of text) {
    while (node && !children[node].has(c)) node = fail[node];
    node = children[node].get(c) ?? 0;
    for (const index of output[node]) counts[index]++;
  }
  return counts;
}

module.exports = { ahoCorasick };
