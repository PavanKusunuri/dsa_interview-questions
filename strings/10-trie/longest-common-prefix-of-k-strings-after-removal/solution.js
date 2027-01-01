function longestCommonPrefixAfterRemoval(words, k) {
  const root = { count: words.length, next: new Map() };
  for (const word of words) {
    let node = root;
    for (const c of word) {
      if (!node.next.has(c)) node.next.set(c, { count: 0, next: new Map() });
      node = node.next.get(c);
      node.count++;
    }
  }
  const good = new Array(Math.max(...words.map((w) => w.length)) + 1).fill(0);
  const stack = [[root, 0]];
  while (stack.length) {
    const [node, depth] = stack.pop();
    for (const child of node.next.values()) {
      if (child.count < k) continue;
      good[depth + 1]++;
      stack.push([child, depth + 1]);
    }
  }
  let deepest = good.length - 1;
  while (deepest && !good[deepest]) deepest--;
  return words.map((word) => {
    if (deepest > word.length) return deepest;
    const path = [root];
    for (let i = 0; i < deepest; i++) path.push(path[i].next.get(word[i]));
    let d = deepest;
    while (d && good[d] === 1 && path[d] && path[d].count === k) d--;
    return d;
  });
}

module.exports = { longestCommonPrefixAfterRemoval };
