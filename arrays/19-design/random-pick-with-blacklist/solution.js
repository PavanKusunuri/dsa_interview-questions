class Solution {
  constructor(n, blacklist) {
    this.size = n - blacklist.length;
    const banned = new Set(blacklist);
    this.remap = new Map();
    let spare = this.size;
    for (const b of blacklist) {
      if (b >= this.size) continue;
      while (banned.has(spare)) spare++;
      this.remap.set(b, spare++);
    }
  }

  pick() {
    const x = Math.floor(Math.random() * this.size);
    return this.remap.get(x) ?? x;
  }
}

module.exports = { Solution };
