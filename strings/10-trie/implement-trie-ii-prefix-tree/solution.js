class Trie {
  constructor() {
    this.root = this.make();
  }

  make() {
    return { pass: 0, end: 0, next: new Map() };
  }

  insert(word) {
    let node = this.root;
    for (const c of word) {
      if (!node.next.has(c)) node.next.set(c, this.make());
      node = node.next.get(c);
      node.pass++;
    }
    node.end++;
  }

  find(text) {
    let node = this.root;
    for (const c of text) {
      node = node.next.get(c);
      if (!node) return this.make();
    }
    return node;
  }

  countWordsEqualTo(word) {
    return this.find(word).end;
  }

  countWordsStartingWith(prefix) {
    return this.find(prefix).pass;
  }

  erase(word) {
    let node = this.root;
    for (const c of word) {
      node = node.next.get(c);
      node.pass--;
    }
    node.end--;
  }
}

module.exports = { Trie };
