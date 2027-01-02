class LockingTree {
  constructor(parent) {
    this.parent = parent;
    this.children = parent.map(() => []);
    for (let i = 1; i < parent.length; i++) this.children[parent[i]].push(i);
    this.holder = new Map();
  }

  lock(num, user) {
    if (this.holder.has(num)) return false;
    this.holder.set(num, user);
    return true;
  }

  unlock(num, user) {
    if (this.holder.get(num) !== user) return false;
    this.holder.delete(num);
    return true;
  }

  upgrade(num, user) {
    for (let node = num; node !== -1; node = this.parent[node]) {
      if (this.holder.has(node)) return false;
    }
    const stack = [num];
    const locked = [];
    while (stack.length) {
      const node = stack.pop();
      if (this.holder.has(node)) locked.push(node);
      stack.push(...this.children[node]);
    }
    if (!locked.length) return false;
    for (const node of locked) this.holder.delete(node);
    this.holder.set(num, user);
    return true;
  }
}

module.exports = { LockingTree };
