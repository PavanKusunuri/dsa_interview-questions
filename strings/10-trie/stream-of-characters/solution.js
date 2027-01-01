class StreamChecker {
  constructor(words) {
    this.root = new Map();
    this.history = [];
    for (const word of words) {
      let node = this.root;
      for (let i = word.length - 1; i >= 0; i--) {
        if (!node.has(word[i])) node.set(word[i], new Map());
        node = node.get(word[i]);
      }
      node.set('$', true);
    }
  }

  query(letter) {
    this.history.push(letter);
    let node = this.root;
    for (let i = this.history.length - 1; i >= 0; i--) {
      node = node.get(this.history[i]);
      if (!node) return false;
      if (node.has('$')) return true;
    }
    return false;
  }
}

module.exports = { StreamChecker };
