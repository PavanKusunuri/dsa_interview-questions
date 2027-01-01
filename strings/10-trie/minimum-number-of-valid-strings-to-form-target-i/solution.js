function minValidStrings(words, target) {
  const children = [new Map()];
  const fail = [0];
  const depth = [0];
  for (const word of words) {
    let node = 0;
    for (const c of word) {
      if (!children[node].has(c)) {
        children[node].set(c, children.length);
        children.push(new Map());
        fail.push(0);
        depth.push(depth[node] + 1);
      }
      node = children[node].get(c);
    }
  }
  const queue = [...children[0].values()];
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    for (const [c, child] of children[node]) {
      let f = fail[node];
      while (f && !children[f].has(c)) f = fail[f];
      fail[child] = children[f].has(c) && children[f].get(c) !== child ? children[f].get(c) : 0;
      queue.push(child);
    }
  }
  const dp = new Array(target.length + 1).fill(0);
  let node = 0;
  for (let i = 0; i < target.length; i++) {
    while (node && !children[node].has(target[i])) node = fail[node];
    node = children[node].get(target[i]) ?? 0;
    if (!node) return -1;
    dp[i + 1] = dp[i + 1 - depth[node]] + 1;
  }
  return dp[target.length];
}

module.exports = { minValidStrings };
