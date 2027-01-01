class PathSystem {
  constructor() {
    this.values = new Map([['', 0]]);
  }

  createPath(path, value) {
    const parent = path.slice(0, path.lastIndexOf('/'));
    if (this.values.has(path) || !this.values.has(parent)) return false;
    this.values.set(path, value);
    return true;
  }

  get(path) {
    return this.values.get(path) ?? -1;
  }
}

module.exports = { PathSystem };
