function indexPairs(text, words) {
  const root = new Map();
  for (const word of words) {
    let node = root;
    for (const c of word) {
      if (!node.has(c)) node.set(c, new Map());
      node = node.get(c);
    }
    node.set('$', true);
  }
  const result = [];
  for (let start = 0; start < text.length; start++) {
    let node = root;
    for (let end = start; end < text.length; end++) {
      node = node.get(text[end]);
      if (!node) break;
      if (node.has('$')) result.push([start, end]);
    }
  }
  return result;
}

module.exports = { indexPairs };
