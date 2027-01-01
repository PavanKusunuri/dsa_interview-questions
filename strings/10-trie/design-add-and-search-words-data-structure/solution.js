class WordDictionary {
  constructor() {
    this.root = new Map();
  }

  addWord(word) {
    let node = this.root;
    for (const c of word) {
      if (!node.has(c)) node.set(c, new Map());
      node = node.get(c);
    }
    node.set('$', true);
  }

  search(word) {
    const dfs = (node, i) => {
      if (i === word.length) return node.has('$');
      if (word[i] === '.') {
        return [...node].some(([key, child]) => key !== '$' && dfs(child, i + 1));
      }
      return node.has(word[i]) && dfs(node.get(word[i]), i + 1);
    };
    return dfs(this.root, 0);
  }
}

module.exports = { WordDictionary };
