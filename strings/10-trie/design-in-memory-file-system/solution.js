class FileSystem {
  constructor() {
    this.root = { children: new Map(), content: null };
  }

  node(path) {
    let node = this.root;
    for (const name of path.split('/').filter(Boolean)) {
      if (!node.children.has(name)) {
        node.children.set(name, { children: new Map(), content: null });
      }
      node = node.children.get(name);
    }
    return node;
  }

  ls(path) {
    const node = this.node(path);
    if (node.content !== null) return [path.split('/').pop()];
    return [...node.children.keys()].sort();
  }

  mkdir(path) {
    this.node(path);
  }

  addContentToFile(path, content) {
    const node = this.node(path);
    node.content = (node.content ?? '') + content;
  }

  readContentFromFile(path) {
    return this.node(path).content;
  }
}

module.exports = { FileSystem };
