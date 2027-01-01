class Trie {
  constructor() {
    this.root = new Map();
  }

  insert(word) {
    let node = this.root;
    for (const c of word) {
      if (!node.has(c)) node.set(c, new Map());
      node = node.get(c);
    }
    node.set('$', true);
  }

  walk(prefix) {
    let node = this.root;
    for (const c of prefix) {
      node = node.get(c);
      if (!node) return null;
    }
    return node;
  }

  search(word) {
    return this.walk(word)?.has('$') ?? false;
  }

  startsWith(prefix) {
    return this.walk(prefix) !== null;
  }
}

module.exports = { Trie };
